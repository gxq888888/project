import request from '@/utils/request'

export function captureVideo(position) {
    return request({
      url: `/monitor/capture`,
      method: 'post',
      data: { position }
    })
  }
  // 可添加其他监控相关API