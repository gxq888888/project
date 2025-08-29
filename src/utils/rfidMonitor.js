import store from '@/store'
import { saveAlarmRecord, triggerHardwareAlarm } from '@/api/alarm'
import { getRfidWhiteList, checkBatteryStatus } from '@/api/vehicle'
import { getDeviceInfo } from '@/api/device'
import { captureVideo } from '@/api/monitor'
import { connectMqtt } from '@/utils/mqttClient'


// 初始化RFID MQTT监听
export function initRfidMqttMonitor() {
  // 初始化MQTT客户端
  const client = initMqttClient()
  
  // 订阅RFID实时数据主题
  subscribe('rfid/realtime', handleRfidData)
  
  // 订阅设备状态主题
  subscribe('rfid/devices/status', handleDeviceStatusUpdate)
  
  return client
}

// 处理接收到的RFID数据
async function handleRfidData(data) {
  console.log('收到RFID数据：', data)
  
  try {
    // 获取设备信息，确定位置类型
    const deviceInfo = await getDeviceInfo(data.deviceId)
    if (!deviceInfo) {
      console.error('未找到设备信息，设备ID：', data.deviceId)
      return
    }
    
    // 1. 检查是否在白名单中
    const whiteList = await getRfidWhiteList({ keyword: data.rfidCardNo })
    const isInWhiteList = whiteList.some(item => item.rfidCardNo === data.rfidCardNo)
    
    // 2. 检查标签类型和电池状态
    let isBatteryExpired = false
    let vehicleInfo = null
    
    if (isInWhiteList) {
      // 查找关联的车辆信息
      const vehicleItem = whiteList.find(item => item.rfidCardNo === data.rfidCardNo)
      if (vehicleItem) {
        vehicleInfo = vehicleItem.vehicleInfo
        
        // 如果是电池标签，检查是否过保
        if (data.tagType === 'battery') {
          const batteryStatus = await checkBatteryStatus(vehicleItem.vehicleId)
          isBatteryExpired = batteryStatus.isExpired
        }
      }
    }
    
    // 3. 判断是否需要报警
    let needAlarm = false
    let alarmType = ''
    let alarmContent = ''
    
    // 位置类型：building_entrance(进楼通道)、elevator(电梯口)、unit_door(单元门口)
    if (deviceInfo.positionType === 'building_entrance') {
      // 进楼通道：非白名单车辆需要报警
      if (!isInWhiteList) {
        needAlarm = true
        alarmType = 'vehicle_in_building'
        alarmContent = `非白名单车辆试图进楼，RFID卡号：${data.rfidCardNo}，车牌号：${data.plateNumber || '未知'}`
      }
    } else if (deviceInfo.positionType === 'elevator' || deviceInfo.positionType === 'unit_door') {
      // 电梯口或单元门口：电池上楼或非白名单需要报警
      if (data.tagType === 'battery') {
        needAlarm = true
        alarmType = 'battery_in_home'
        if (isBatteryExpired) {
          alarmContent = `过保电池试图上楼，RFID卡号：${data.rfidCardNo}，车辆信息：${vehicleInfo || '未知'}`
        } else if (!isInWhiteList) {
          alarmContent = `非白名单电池试图上楼，RFID卡号：${data.rfidCardNo}`
        } else {
          alarmContent = `电池违规上楼，RFID卡号：${data.rfidCardNo}，车辆信息：${vehicleInfo || '未知'}`
        }
      } else if (!isInWhiteList) {
        needAlarm = true
        alarmType = 'vehicle_in_building'
        alarmContent = `非白名单车辆试图进入单元/电梯，RFID卡号：${data.rfidCardNo}，车牌号：${data.plateNumber || '未知'}`
      }
    }
    
    // 4. 如果需要报警，记录并触发相关设备
    if (needAlarm) {
      // 触发硬件报警（声光报警、电梯控制等）
      await triggerHardwareAlarm({
        deviceId: data.deviceId,
        alarmType: alarmType,
        // 电池上楼且在电梯口，触发电梯控制
        controlElevator: alarmType === 'battery_in_home' && deviceInfo.positionType === 'elevator'
      })
      
      // 抓拍现场照片/视频
      let videoUrl = ''
      try {
        const captureResult = await captureVideo(deviceInfo.position)
        videoUrl = captureResult.videoUrl
      } catch (error) {
        console.error('抓拍视频失败：', error)
      }
      
      // 保存报警记录
      const alarmRecord = {
        alarmType: alarmType,
        content: alarmContent,
        position: deviceInfo.position,
        positionType: deviceInfo.positionType,
        rfidCardNo: data.rfidCardNo,
        plateNumber: data.plateNumber || '',
        vehicleInfo: vehicleInfo || '',
        deviceId: data.deviceId,
        deviceNo: deviceInfo.deviceNo,
        hasVideo: !!videoUrl,
        videoUrl: videoUrl,
        status: 'unhandled',
        createTime: new Date().toISOString()
      }
      
      await saveAlarmRecord(alarmRecord)
      
      // 发送通知给前端
      store.dispatch('notification/addNotification', {
        type: 'alarm',
        title: alarmType === 'battery_in_home' ? '电池上楼报警' : '车辆进楼报警',
        content: alarmContent,
        time: new Date().toISOString()
      })
      
      // 触发全局事件，用于实时刷新报警列表
      window.dispatchEvent(new CustomEvent('alarmCreated', { detail: alarmRecord }))
    }
    
    // 5. 无论是否报警，都记录检测记录
    store.dispatch('rfidRecord/saveRfidDetectionRecord', {
      rfidCardNo: data.rfidCardNo,
      tagType: data.tagType,
      deviceId: data.deviceId,
      deviceNo: deviceInfo.deviceNo,
      position: deviceInfo.position,
      positionType: deviceInfo.positionType,
      plateNumber: data.plateNumber || '',
      isInWhiteList: isInWhiteList,
      isBatteryExpired: isBatteryExpired,
      detectionTime: new Date().toISOString()
    })
    
  } catch (error) {
    console.error('处理RFID数据时发生错误：', error)
  }
}

// 处理设备状态更新
function handleDeviceStatusUpdate(data) {
  console.log('设备状态更新:', data)
  // 更新设备状态到Store
  store.dispatch('rfid/updateDeviceStatus', data)
}


export default {
  init: initRfidMqttMonitor
}