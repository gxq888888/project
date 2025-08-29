import request from '@/utils/request'

export default {
  // 获取报警列表
  getAlarms(params) {
    return request({
      url: '/alarms',
      method: 'get',
      params
    })
  },
  
  // 处理报警
  handleAlarm(alarmId, data) {
    return request({
      url: `/alarms/${alarmId}/handle`,
      method: 'post',
      data
    })
  },
  
  // 获取报警统计数据
  getAlarmStats(params) {
    return request({
      url: '/alarms/stats',
      method: 'get',
      params
    })
  }
}
  export function saveAlarmRecord(data) {
  return request({
    url: '/alarms',
    method: 'post',
    data
  })
}

export function triggerHardwareAlarm(data) {
  return request({
    url: '/alarms/trigger-hardware',
    method: 'post',
    data
  })
}
