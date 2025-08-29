import store from '@/store'
import Paho from 'paho-mqtt'


let client = null
let reconnectTimer = null
let messageCallbacks = {}; 

// 连接MQTT服务器
export function connectMqtt(host, port, clientId) {
  // 关闭现有连接
  if (client) {
    client.disconnect()
  }

  // 创建客户端实例
  client = new Paho.Client(host, port, clientId)

  // 设置连接选项
  const options = {
    timeout: 3,
    keepAliveInterval: 60,
    onSuccess: onConnect,
    onFailure: onConnectionLost,
    userName: 'vpc-d7k84qnol3'
    //password: 'your-password'
  }

  // 连接服务器
  client.connect(options)

  // 设置消息回调
  client.onMessageArrived = onMessageArrived
  client.onConnectionLost = onConnectionLost
}

// 连接成功回调
function onConnect() {
  console.log('MQTT连接成功')
  clearTimeout(reconnectTimer)
  
  // 订阅需要的主题
  client.subscribe('rfid/realtime', { qos: 1 })
  client.subscribe('device/status', { qos: 1 })
  client.subscribe('alarm', { qos: 1 })
}

// 连接丢失回调
function onConnectionLost(responseObject) {
  console.log('MQTT连接丢失，正在重连...')
  if (responseObject.errorCode !== 0) {
    console.log('连接丢失原因:', responseObject.errorMessage)
  }
  
  // 5秒后重连
  reconnectTimer = setTimeout(() => {
    connectMqtt(
      process.env.VUE_APP_MQTT_HOST,
      process.env.VUE_APP_MQTT_PORT,
      `client-${Math.random().toString(36).substr(2, 9)}`
    )
  }, 5000)
}

// 消息接收回调
function onMessageArrived(message) {
  console.log('收到MQTT消息:', message.destinationName, message.payloadString)
  
  // 调用对应主题的回调
  if (messageCallbacks[message.destinationName]) {
  try {
    const payload = JSON.parse(message.payloadString)
     messageCallbacks[message.destinationName](payload)
    
    // 根据主题分发消息
    switch (message.destinationName) {
      case 'rfid/realtime':
        store.dispatch('rfid/receiveRealTimeData', payload)
        break
      case 'device/status':
        store.commit('rfid/UPDATE_DEVICE_STATUS', {
          deviceId: payload.deviceId,
          status: payload.status
        })
        break
      case 'alarm':
        store.dispatch('alarm/fetchAlarms')
        break
    }
  } catch (error) {
    console.error('解析MQTT消息失败:', error)
  }
}
}

// 发送MQTT消息
export function sendMqttMessage(topic, message) {
  if (client && client.isConnected()) {
    const mqttMessage = new Paho.Message(JSON.stringify(message))
    mqttMessage.destinationName = topic
    mqttMessage.qos = 1
    client.send(mqttMessage)
    return true
  }
  return false
}


export function initRfidMqttMonitor() {
  // 连接MQTT服务器（使用环境变量配置）
  const client = connectMqtt(
    process.env.VUE_APP_MQTT_HOST,
    process.env.VUE_APP_MQTT_PORT,
    `client-${Math.random().toString(36).substr(2, 9)}`
  )
  
  return client
}

// 在 mqttClient.js 中添加
export function subscribe(topic, callback) {
  if (client && client.isConnected()) {
    client.subscribe(topic, { qos: 1 })
    // 存储回调以便在 onMessageArrived 中处理
    if (callback) {
      // 需要在 mqttClient.js 中维护一个回调映射表
      messageCallbacks[topic] = callback;
    }
    return true
  }
  return false
}
// 断开MQTT连接
export function disconnectMqtt() {
  if (client) {
    client.disconnect()
    client = null
  }
  if (reconnectTimer) {
    clearTimeout(reconnectTimer)
    reconnectTimer = null
  }
}