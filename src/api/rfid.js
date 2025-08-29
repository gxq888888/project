import request from '@/utils/request'

export default {
  // 获取所有RFID设备列表
  getRfidDevices(params) {
    return request({
      url: '/rfid/devices',
      method: 'get',
      params
    })
  },
  
  // 获取设备实时状态
  getDeviceStatus(deviceId) {
    return request({
      url: `/rfid/devices/${deviceId}/status`,
      method: 'get'
    })
  },
  
  // 控制设备（启动/停止/重启）
  controlDevice(deviceId, action) {
    return request({
      url: `/rfid/devices/${deviceId}/control`,
      method: 'post',
      data: { action }
    })
  },  // 注意这里的逗号
  
  // 获取设备读取记录
  getDeviceRecords(deviceId, params) {
    return request({
      url: `/rfid/devices/${deviceId}/records`,
      method: 'get',
      params
    })
  }  // 最后一个方法后不需要逗号
}