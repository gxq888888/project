import { dateFormat } from './BaseUtil'

/**
 * 解析RFID原始数据
 * @param {Object} rawData 原始RFID数据
 * @returns {Object} 解析后的RFID数据
 */
export function parseRfidData(rawData) {
  try {
    // 假设原始数据格式包含tagId, deviceId, timestamp等字段
    return {
      tagId: rawData.tagId,
      deviceId: rawData.deviceId,
      deviceName: rawData.deviceName || `设备${rawData.deviceId}`,
      timestamp: rawData.timestamp,
      timeStr: dateFormat(rawData.timestamp),
      signalStrength: rawData.rssi,
      // 判断信号强度是否正常
      signalNormal: rawData.rssi > -80,
      // 解析标签类型
      tagType: parseTagType(rawData.tagId)
    }
  } catch (error) {
    console.error('解析RFID数据失败:', error)
    return rawData
  }
}

/**
 * 解析标签类型
 * @param {String} tagId 标签ID
 * @returns {String} 标签类型
 */
export function parseTagType(tagId) {
  // 根据标签ID的前缀判断类型，实际应用中可能需要调整
  if (tagId.startsWith('EV')) {
    return '电动车标签'
  } else if (tagId.startsWith('PER')) {
    return '人员标签'
  } else if (tagId.startsWith('STA')) {
    return '固定资产标签'
  } else {
    return '未知标签'
  }
}

/**
 * 解析设备状态数据
 * @param {Object} statusData 设备状态原始数据
 * @returns {Object} 解析后的设备状态
 */
export function parseDeviceStatus(statusData) {
  return {
    deviceId: statusData.deviceId,
    status: statusData.status,
    statusText: statusData.status === 'online' ? '在线' : '离线',
    lastActive: statusData.lastActive ? dateFormat(statusData.lastActive) : '未知',
    signal: statusData.signal || 0,
    battery: statusData.battery || 0,
    batteryStatus: getBatteryStatus(statusData.battery),
    readCount: statusData.readCount || 0,
    errorCount: statusData.errorCount || 0,
    firmwareVersion: statusData.firmwareVersion || '未知'
  }
}

/**
 * 获取电池状态文本
 * @param {Number} battery 电池百分比
 * @returns {String} 电池状态
 */
function getBatteryStatus(battery) {
  if (battery > 70) return '良好'
  if (battery > 30) return '一般'
  if (battery > 10) return '低电量'
  return '需充电'
}