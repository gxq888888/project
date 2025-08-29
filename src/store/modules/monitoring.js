// 监测模块状态管理
export default {
  namespaced: true,
  actions: {
    // 获取设备列表
    getDeviceList({ commit }, params) {
      return Request.get("/monitoring/device/list", { params })
        .then(res => {
          return Promise.resolve(res.data);
        })
        .catch(err => {
          return Promise.reject(err);
        });
    },
      saveRfidRecord({ commit }, data) {
      return Request.post("/monitoring/rfid/record", data)
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    },
    
    // 新增：获取RFID白名单
    getRfidWhiteList({ commit }, params) {
      return Request.get("/monitoring/rfid/white-list", { params })
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    },
    
    // 新增：删除RFID白名单
    deleteRfidWhiteList({ commit }, id) {
      return Request.delete(`/monitoring/rfid/white-list/${id}`)
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    },
  
    // 保存设备信息（新增/编辑）
    saveDevice({ commit }, data) {
      if (data.id) {
        return Request.put(`/monitoring/device/${data.id}`, data)
          .then(res => Promise.resolve(res.data))
          .catch(err => Promise.reject(err));
      } else {
        return Request.post("/monitoring/device", data)
          .then(res => Promise.resolve(res.data))
          .catch(err => Promise.reject(err));
      }
    },

    // 删除设备
    deleteDevice({ commit }, ids) {
      return Request.delete("/monitoring/device", { data: { ids } })
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    },

    // 刷新设备状态
    refreshDeviceStatus({ commit }) {
      return Request.post("/monitoring/device/refresh-status")
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    },

    // 获取设备详情
    getDeviceDetail({ commit }, id) {
      return Request.get(`/monitoring/device/${id}`)
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    },

    // 获取报警列表
    getAlarmList({ commit }, params) {
      return Request.get("/monitoring/alarm/list", { params })
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    },

    // 处理报警
    handleAlarm({ commit }, data) {
      return Request.put(`/monitoring/alarm/handle/${data.id}`, data)
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    },

    // 导出报警记录
    exportAlarmRecord({ commit }, params) {
      return Request.get("/monitoring/alarm/export", { 
        params,
        responseType: 'blob'
      })
        .then(res => Promise.resolve(res))
        .catch(err => Promise.reject(err));
    },

    // 获取报警详情
    getAlarmDetail({ commit }, id) {
      return Request.get(`/monitoring/alarm/${id}`)
        .then(res => Promise.resolve(res.data))
        .catch(err => Promise.reject(err));
    }
  }
};
