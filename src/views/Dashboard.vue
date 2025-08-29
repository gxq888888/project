<template>
  <div class="dashboard-container">
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="12" :sm="6" :lg="3">
        <el-card class="stats-card">
          <div class="stats-content">
            <div class="stats-number">{{ totalDevices }}</div>
            <div class="stats-label">RFID设备总数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="6" :lg="3">
        <el-card class="stats-card">
          <div class="stats-content">
            <div class="stats-number">{{ onlineDevices }}</div>
            <div class="stats-label">在线设备数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="6" :lg="3">
        <el-card class="stats-card">
          <div class="stats-content">
            <div class="stats-number">{{ totalVehicles }}</div>
            <div class="stats-label">登记车辆数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="6" :lg="3">
        <el-card class="stats-card warning">
          <div class="stats-content">
            <div class="stats-number">{{ unhandledAlarms }}</div>
            <div class="stats-label">未处理报警</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 图表区域 -->
    <el-row :gutter="20" class="charts-row">
      <el-col :xs="24" :lg="12">
        <el-card>
          <div slot="header">报警趋势</div>
          <ve-line 
            :data="alarmTrendData" 
            :settings="alarmTrendSettings" 
            height="300px"
          ></ve-line>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card>
          <div slot="header">报警类型分布</div>
          <ve-pie 
            :data="alarmTypeData" 
            :settings="alarmTypeSettings" 
            height="300px"
          ></ve-pie>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 最近报警 -->
    <el-row class="recent-alarms">
      <el-col :xs="24">
        <el-card>
          <div slot="header" class="clearfix">
            <span>最近报警</span>
            <el-button 
              style="float: right; padding: 3px 0" 
              type="text"
              @click="$router.push('/alarm')"
            >
              查看全部
            </el-button>
          </div>
          <div class="alarm-list">
            <alarm-card 
              v-for="alarm in recentAlarms" 
              :key="alarm.id" 
              :alarm="alarm"
            ></alarm-card>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import AlarmCard from '@/components/alarm/AlarmCard'
import { initRfidMqttMonitor } from '@/utils/mqttClient'
import { disconnectMqtt } from '@/utils/mqttClient'

export default {
  name: 'Dashboard',
  components: {
    AlarmCard
  },
  data() {
    return {
      // 图表配置
      alarmTrendSettings: {
        xAxisType: 'category',
        yAxisType: 'value',
        legendPosition: 'top'
      },
      alarmTrendData: {
        columns: ['日期', '进楼报警', '异常行为', '设备异常'],
        rows: []
      },
      alarmTypeSettings: {
        radius: ['40%', '70%']
      },
      alarmTypeData: {
        columns: ['类型', '数量'],
        rows: []
      }
    }
  },
  computed: {
    ...mapState('rfid', ['devices']),
    ...mapState('alarm', ['alarms', 'unhandledCount', 'alarmStats']),
    ...mapState('vehicle', ['totalVehicles']),
    
    // 设备统计
    totalDevices() {
      return this.devices.length
    },
    onlineDevices() {
      return this.devices.filter(device => device.status === 'online').length
    },
    // 未处理报警数
    unhandledAlarms() {
      return this.unhandledCount
    },
    // 最近报警
    recentAlarms() {
      return this.alarms.slice(0, 3)
    }
  },
  mounted() {
       // 连接MQTT获取实时数据
    initRfidMqttMonitor()
    
    // 初始化数据
    this.initData()
  },
  beforeDestroy() {
     // 组件销毁时关闭MQTT连接
    disconnectMqtt()
    // 清除其他定时器等
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  methods: {
    ...mapActions('rfid', ['fetchDevices']),
    ...mapActions('alarm', ['fetchAlarms', 'fetchAlarmStats']),
    ...mapActions('vehicle', ['fetchVehicleCount']),
    
    async initData() {
      // 获取设备数据
      await this.fetchDevices()
      // 获取报警数据
      await this.fetchAlarms({ limit: 3 })
      // 获取报警统计
      await this.fetchAlarmStats()
      // 获取车辆总数
      await this.fetchVehicleCount()
      
      // 处理图表数据
      this.processChartData()
    },
    
    processChartData() {
      // 处理报警趋势数据
      if (this.alarmStats.trend) {
        this.alarmTrendData.rows = this.alarmStats.trend
      }
      
      // 处理报警类型分布数据
      if (this.alarmStats.typeDistribution) {
        this.alarmTypeData.rows = Object.entries(this.alarmStats.typeDistribution).map(([type, count]) => {
          let typeName = '未知'
          switch (type) {
            case 'entry':
              typeName = '电动车进楼'
              break
            case 'abnormal':
              typeName = '异常行为'
              break
            case 'device_error':
              typeName = '设备异常'
              break
          }
          return { 类型: typeName, 数量: count }
        })
      }
    }
  },
  watch: {
    alarmStats: {
      deep: true,
      handler() {
        this.processChartData()
      }
    }
  }
}
</script>

<style scoped>
.dashboard-container {
  padding: 15px;
}

.stats-row {
  margin-bottom: 20px;
}

.stats-card {
  height: 100%;
  background-color: #f5f7fa;
}

.stats-card.warning {
  background-color: #fff5f5;
}

.stats-content {
  text-align: center;
  padding: 15px 0;
}

.stats-number {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 5px;
  color: #1890ff;
}

.stats-card.warning .stats-number {
  color: #f5222d;
}

.stats-label {
  color: #666;
  font-size: 14px;
}

.charts-row {
  margin-bottom: 20px;
}

.recent-alarms {
  margin-top: 20px;
}

.alarm-list {
  max-height: 400px;
  overflow-y: auto;
  padding-right: 10px;
}
</style>