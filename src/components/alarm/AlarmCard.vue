<template>
  <el-card class="alarm-card" :class="alarm.status === 'unhandled' ? 'unhandled' : ''">
    <div class="alarm-header">
      <div class="alarm-type">
        <el-tag :type="getAlarmTypeTagType(alarm.type)">{{ getAlarmTypeName(alarm.type) }}</el-tag>
      </div>
      <div class="alarm-time">{{ alarm.createTime | dateFormat }}</div>
    </div>
    
    <div class="alarm-content">
      <p>
        <span class="label">位置：</span>
        <span>{{ alarm.location || '未知位置' }}</span>
      </p>
      <p>
        <span class="label">车辆信息：</span>
        <span>{{ alarm.vehicleInfo || '未知车辆' }}</span>
      </p>
      <p>
        <span class="label">报警原因：</span>
        <span>{{ alarm.reason }}</span>
      </p>
    </div>
    
    <div class="alarm-actions" v-if="alarm.status === 'unhandled'">
      <el-button 
        size="mini" 
        type="primary" 
        @click="handleAlarm(alarm.id, 'confirmed')"
      >
        确认处理
      </el-button>
      <el-button 
        size="mini" 
        @click="handleAlarm(alarm.id, 'false_alarm')"
      >
        误报
      </el-button>
    </div>
    
    <div class="alarm-handled" v-else>
      <p>
        <span class="label">处理状态：</span>
        <span>{{ alarm.handleStatus === 'confirmed' ? '已确认处理' : '已标记为误报' }}</span>
      </p>
      <p v-if="alarm.handleTime">
        <span class="label">处理时间：</span>
        <span>{{ alarm.handleTime | dateFormat }}</span>
      </p>
      <p v-if="alarm.handler">
        <span class="label">处理人：</span>
        <span>{{ alarm.handler }}</span>
      </p>
    </div>
  </el-card>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'AlarmCard',
  props: {
    alarm: {
      type: Object,
      required: true,
      default: () => ({})
    }
  },
  filters: {
    dateFormat(time) {
      return this.$dateFormat(time)
    }
  },
  methods: {
    ...mapActions('alarm', ['handleAlarm']),
    
    // 获取报警类型名称
    getAlarmTypeName(type) {
      const typeMap = {
        'entry': '电动车进楼',
        'abnormal': '异常行为',
        'device_error': '设备异常'
      }
      return typeMap[type] || '未知报警'
    },
    
    // 获取报警类型标签样式
    getAlarmTypeTagType(type) {
      const typeMap = {
        'entry': 'danger',
        'abnormal': 'warning',
        'device_error': 'info'
      }
      return typeMap[type] || 'warning'
    },
    
    // 处理报警
    async handleAlarm(alarmId, status) {
      this.$prompt('请输入处理备注', '处理报警', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPlaceholder: '请输入处理情况'
      }).then(async ({ value }) => {
        await this.handleAlarm(alarmId, {
          status,
          remark: value
        })
        this.$message.success('处理成功')
      }).catch(() => {
        this.$message.info('已取消处理')
      })
    }
  }
}
</script>

<style scoped>
.alarm-card {
  margin-bottom: 15px;
  transition: all 0.3s;
}

.alarm-card.unhandled {
  border-left: 4px solid #F56C6C;
  box-shadow: 0 2px 12px 0 rgba(245, 108, 108, 0.1);
}

.alarm-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px dashed #eee;
}

.alarm-content p {
  margin: 8px 0;
  line-height: 1.5;
}

.label {
  color: #606266;
  font-weight: 500;
  display: inline-block;
  width: 80px;
}

.alarm-actions {
  margin-top: 15px;
  text-align: right;
}

.alarm-handled {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed #eee;
  font-size: 13px;
}

.alarm-handled p {
  margin: 5px 0;
}
</style>