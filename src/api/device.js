import request from '@/utils/request'

export function getDeviceInfo(deviceId) {
  return request({
    url: `/devices/${deviceId}`,
    method: 'get'
  })
}