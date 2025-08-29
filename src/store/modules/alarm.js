import alarmApi from '@/api/alarm'

const state = {
  alarms: [],
  unhandledCount: 0,
  alarmStats: {}
}

const mutations = {
  SET_ALARMS(state, alarms) {
    state.alarms = alarms
  },
  SET_UNHANDLED_COUNT(state, count) {
    state.unhandledCount = count
  },
  SET_ALARM_STATS(state, stats) {
    state.alarmStats = stats
  },
  UPDATE_ALARM_STATUS(state, { alarmId, status }) {
    const index = state.alarms.findIndex(alarm => alarm.id === alarmId)
    if (index !== -1) {
      state.alarms[index].status = status
      state.unhandledCount = state.alarms.filter(a => a.status === 'unhandled').length
    }
  }
}

const actions = {
  // 获取报警列表
  async fetchAlarms({ commit }, params) {
    const res = await alarmApi.getAlarms(params)
    commit('SET_ALARMS', res.data)
    commit('SET_UNHANDLED_COUNT', res.data.filter(a => a.status === 'unhandled').length)
    return res
  },
  
  // 处理报警
  async handleAlarm({ commit }, { alarmId, data }) {
    const res = await alarmApi.handleAlarm(alarmId, data)
    commit('UPDATE_ALARM_STATUS', { alarmId, status: 'handled' })
    return res
  },
  
  // 获取报警统计
  async fetchAlarmStats({ commit }, params) {
    const res = await alarmApi.getAlarmStats(params)
    commit('SET_ALARM_STATS', res.data)
    return res
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}