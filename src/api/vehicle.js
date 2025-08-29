import request from '@/utils/request'

export default {
  
  // 获取车辆列表
  getVehicles(params) {
    return request({
      url: '/vehicles',
      method: 'get',
      params
    })
  },
  
  // 获取车辆详情
  getVehicleDetail(vehicleId) {
    return request({
      url: `/vehicles/${vehicleId}`,
      method: 'get'
    })
  },
  
  // 绑定RFID标签
  bindRfidTag(vehicleId, tagId) {
    return request({
      url: `/vehicles/${vehicleId}/bind-tag`,
      method: 'post',
      data: { tagId }
    })
  },
  
  // 新增车辆信息
  addVehicle(data) {
    return request({
      url: '/vehicles',
      method: 'post',
      data
    })
  }
}

export function checkBatteryStatus(data) {
  return request({
    url: '/alarms',
    method: 'post',
    data
  })
}

export function getRfidWhiteList(data) {
  return request({
    url: '/alarms/trigger-hardware',
    method: 'post',
    data
  })
}
