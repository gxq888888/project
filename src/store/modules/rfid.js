import rfidApi from '@/api/rfid'

const state = {
  devices: [],
  currentDevice: null,
  deviceStatus: {},
  realTimeData: []
}

const mutations = {
  SET_DEVICES(state, devices) {
    state.devices = devices
  },
  SET_CURRENT_DEVICE(state, device) {
    state.currentDevice = device
  },
  UPDATE_DEVICE_STATUS(state, { deviceId, status }) {
    state.deviceStatus[deviceId] = status
  },
  ADD_REAL_TIME_DATA(state, data) {
    state.realTimeData.unshift(data)
    // 限制数据量，只保留最近100条
    if (state.realTimeData.length > 100) {
      state.realTimeData.pop()
    }
  }
}

const actions = {
  // 获取设备列表
  async fetchDevices({ commit }, params) {
    const res = await rfidApi.getRfidDevices(params)
    commit('SET_DEVICES', res.data)
    return res
  },
  
  // 获取设备状态
  async fetchDeviceStatus({ commit }, deviceId) {
    const res = await rfidApi.getDeviceStatus(deviceId)
    commit('UPDATE_DEVICE_STATUS', { deviceId, status: res.data })
    return res
  },
  
  // 控制设备
  async controlDevice(_, { deviceId, action }) {
    return await rfidApi.controlDevice(deviceId, action)
  },
  
  // 接收实时数据（通常由WebSocket调用）
  receiveRealTimeData({ commit }, data) {
    commit('ADD_REAL_TIME_DATA', data)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}