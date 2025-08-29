<template>
  <div class="statistics-analysis-container">
    <el-card>
      <div class="analysis-header">
        <h2>电动车进楼入户检测系统统计分析</h2>
        <div class="analysis-controls">
          <el-select v-model="timeRange" placeholder="时间范围" @change="handleTimeRangeChange">
            <el-option label="今日" value="today"></el-option>
            <el-option label="本周" value="week"></el-option>
            <el-option label="本月" value="month"></el-option>
            <el-option label="本季度" value="quarter"></el-option>
            <el-option label="本年" value="year"></el-option>
            <el-option label="自定义" value="custom"></el-option>
          </el-select>
          <el-date-picker
            v-model="customDateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="margin-left: 10px"
            v-if="timeRange === 'custom'"
            @change="handleCustomDateChange"
          ></el-date-picker>
          <el-button type="primary" @click="refreshData" style="margin-left: 10px">
            <i class="el-icon-refresh"></i> 刷新数据
          </el-button>
        </div>
      </div>

      <!-- 统计卡片 -->
      <div class="statistics-cards">
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-label">总检测次数</div>
            <div class="stat-value">{{ totalDetectionCount }}</div>
            <div class="stat-trend" :class="detectionTrendClass">
              <i class="el-icon-arrow-up" v-if="detectionTrend > 0"></i>
              <i class="el-icon-arrow-down" v-if="detectionTrend < 0"></i>
              <span>{{ Math.abs(detectionTrend) }}%</span>
              <span class="trend-compare">较上期</span>
            </div>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-label">白名单通过次数</div>
            <div class="stat-value">{{ whiteListPassCount }}</div>
            <div class="stat-rate">占比 {{ whiteListPassRate }}%</div>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-label">报警总次数</div>
            <div class="stat-value">{{ totalAlarmCount }}</div>
            <div class="stat-trend" :class="alarmTrendClass">
              <i class="el-icon-arrow-up" v-if="alarmTrend > 0"></i>
              <i class="el-icon-arrow-down" v-if="alarmTrend < 0"></i>
              <span>{{ Math.abs(alarmTrend) }}%</span>
              <span class="trend-compare">较上期</span>
            </div>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-label">电池过保报警</div>
            <div class="stat-value">{{ batteryExpireAlarmCount }}</div>
            <div class="stat-rate">占比 {{ batteryExpireAlarmRate }}%</div>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-label">平均处理时长(分钟)</div>
            <div class="stat-value">{{ avgHandleTime }}</div>
            <div class="stat-trend" :class="handleTimeTrendClass">
              <i class="el-icon-arrow-up" v-if="handleTimeTrend > 0"></i>
              <i class="el-icon-arrow-down" v-if="handleTimeTrend < 0"></i>
              <span>{{ Math.abs(handleTimeTrend) }}%</span>
              <span class="trend-compare">较上期</span>
            </div>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-label">设备在线率</div>
            <div class="stat-value">{{ deviceOnlineRate }}%</div>
            <div class="stat-trend" :class="deviceOnlineTrendClass">
              <i class="el-icon-arrow-up" v-if="deviceOnlineTrend > 0"></i>
              <i class="el-icon-arrow-down" v-if="deviceOnlineTrend < 0"></i>
              <span>{{ Math.abs(deviceOnlineTrend) }}%</span>
              <span class="trend-compare">较上期</span>
            </div>
          </div>
        </el-card>
      </div>

      <!-- 图表分析 -->
      <div class="charts-container">
        <el-card class="chart-card">
          <div slot="header">检测与报警趋势</div>
          <div class="chart-wrapper">
            <canvas id="detectionAlarmChart"></canvas>
          </div>
        </el-card>
        
        <el-card class="chart-card">
          <div slot="header">报警类型分布</div>
          <div class="chart-wrapper">
            <canvas id="alarmTypeChart"></canvas>
          </div>
        </el-card>
        
        <el-card class="chart-card">
          <div slot="header">各楼栋报警统计</div>
          <div class="chart-wrapper">
            <canvas id="buildingAlarmChart"></canvas>
          </div>
        </el-card>
        
        <el-card class="chart-card">
          <div slot="header">电池过保分析</div>
          <div class="chart-wrapper">
            <canvas id="batteryExpireChart"></canvas>
          </div>
        </el-card>
      </div>
    </el-card>
  </div>
</template>

<script>
import { getStatisticsData } from '@/api/statistics'
import Chart from 'chart.js/auto'

export default {
  name: 'StatisticsAnalysis',
  data() {
    return {
      timeRange: 'month',
      customDateRange: [],
      // 统计数据
      totalDetectionCount: 0,
      whiteListPassCount: 0,
      whiteListPassRate: 0,
      totalAlarmCount: 0,
      batteryExpireAlarmCount: 0,
      batteryExpireAlarmRate: 0,
      avgHandleTime: 0,
      deviceOnlineRate: 0,
      // 趋势数据
      detectionTrend: 0,
      alarmTrend: 0,
      handleTimeTrend: 0,
      deviceOnlineTrend: 0,
      // 图表实例
      charts: {}
    }
  },
  computed: {
    detectionTrendClass() {
      return this.detectionTrend > 0 ? 'trend-up' : this.detectionTrend < 0 ? 'trend-down' : 'trend-flat'
    },
    alarmTrendClass() {
      return this.alarmTrend > 0 ? 'trend-up' : this.alarmTrend < 0 ? 'trend-down' : 'trend-flat'
    },
    handleTimeTrendClass() {
      return this.handleTimeTrend > 0 ? 'trend-up' : this.handleTimeTrend < 0 ? 'trend-down' : 'trend-flat'
    },
    deviceOnlineTrendClass() {
      return this.deviceOnlineTrend > 0 ? 'trend-up' : this.deviceOnlineTrend < 0 ? 'trend-down' : 'trend-flat'
    }
  },
  created() {
    this.loadStatisticsData()
  },
  mounted() {
    // 监听窗口大小变化，重绘图表
    window.addEventListener('resize', this.handleWindowResize)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleWindowResize)
    // 销毁图表实例
    Object.values(this.charts).forEach(chart => {
      if (chart) chart.destroy()
    })
  },
  methods: {
    loadStatisticsData() {
      const params = {
        timeRange: this.timeRange
      }
      
      if (this.timeRange === 'custom' && this.customDateRange && this.customDateRange.length === 2) {
        params.startTime = this.formatDate(this.customDateRange[0])
        params.endTime = this.formatDate(this.customDateRange[1])
      }
      
      getStatisticsData(params).then(res => {
        const data = res.data
        // 更新统计数据
        this.totalDetectionCount = data.totalDetectionCount
        this.whiteListPassCount = data.whiteListPassCount
        this.whiteListPassRate = data.whiteListPassRate.toFixed(1)
        this.totalAlarmCount = data.totalAlarmCount
        this.batteryExpireAlarmCount = data.batteryExpireAlarmCount
        this.batteryExpireAlarmRate = data.batteryExpireAlarmRate.toFixed(1)
        this.avgHandleTime = data.avgHandleTime.toFixed(1)
        this.deviceOnlineRate = data.deviceOnlineRate.toFixed(1)
        
        // 更新趋势数据
        this.detectionTrend = data.detectionTrend.toFixed(1)
        this.alarmTrend = data.alarmTrend.toFixed(1)
        this.handleTimeTrend = data.handleTimeTrend.toFixed(1)
        this.deviceOnlineTrend = data.deviceOnlineTrend.toFixed(1)
        
        // 更新图表
        this.updateCharts(data.chartData)
      }).catch(err => {
        this.$message.error('加载统计数据失败：' + err.message)
      })
    },
    formatDate(date) {
      if (!date) return ''
      const d = new Date(date)
      return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`
    },
    handleTimeRangeChange() {
      if (this.timeRange !== 'custom') {
        this.loadStatisticsData()
      }
    },
    handleCustomDateChange() {
      if (this.customDateRange && this.customDateRange.length === 2) {
        this.loadStatisticsData()
      }
    },
    refreshData() {
      this.loadStatisticsData()
      this.$message.success('数据已刷新')
    },
    updateCharts(chartData) {
      // 检测与报警趋势图
      this.updateDetectionAlarmChart(chartData.detectionAlarmData)
      
      // 报警类型分布图
      this.updateAlarmTypeChart(chartData.alarmTypeData)
      
      // 各楼栋报警统计图
      this.updateBuildingAlarmChart(chartData.buildingAlarmData)
      
      // 电池过保分析图
      this.updateBatteryExpireChart(chartData.batteryExpireData)
    },
    updateDetectionAlarmChart(data) {
      const ctx = document.getElementById('detectionAlarmChart').getContext('2d')
      
      if (this.charts.detectionAlarmChart) {
        this.charts.detectionAlarmChart.destroy()
      }
      
      this.charts.detectionAlarmChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.labels,
          datasets: [
            {
              label: '检测次数',
              data: data.detectionData,
              borderColor: '#409EFF',
              backgroundColor: 'rgba(64, 158, 255, 0.1)',
              fill: true,
              tension: 0.3
            },
            {
              label: '报警次数',
              data: data.alarmData,
              borderColor: '#F56C6C',
              backgroundColor: 'rgba(245, 108, 108, 0.1)',
              fill: true,
              tension: 0.3
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top',
            },
            tooltip: {
              mode: 'index',
              intersect: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0
              }
            }
          }
        }
      })
    },
    updateAlarmTypeChart(data) {
      const ctx = document.getElementById('alarmTypeChart').getContext('2d')
      
      if (this.charts.alarmTypeChart) {
        this.charts.alarmTypeChart.destroy()
      }
      
      this.charts.alarmTypeChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: data.labels,
          datasets: [{
            data: data.values,
            backgroundColor: [
              '#F56C6C', // 电池上楼
              '#E6A23C', // 车辆进楼
              '#909399'  // 处置超期
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const label = context.label || ''
                  const value = context.raw || 0
                  const total = context.dataset.data.reduce((a, b) => a + b, 0)
                  const percentage = ((value / total) * 100).toFixed(1)
                  return `${label}: ${value} (${percentage}%)`
                }
              }
            }
          }
        }
      })
    },
    updateBuildingAlarmChart(data) {
      const ctx = document.getElementById('buildingAlarmChart').getContext('2d')
      
      if (this.charts.buildingAlarmChart) {
        this.charts.buildingAlarmChart.destroy()
      }
      
      this.charts.buildingAlarmChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: data.labels,
          datasets: [{
            label: '报警次数',
            data: data.values,
            backgroundColor: 'rgba(160, 212, 104, 0.8)',
            borderColor: '#67C23A',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0
              }
            }
          }
        }
      })
    },
    updateBatteryExpireChart(data) {
      const ctx = document.getElementById('batteryExpireChart').getContext('2d')
      
      if (this.charts.batteryExpireChart) {
        this.charts.batteryExpireChart.destroy()
      }
      
      this.charts.batteryExpireChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: data.labels,
          datasets: [
            {
              label: '过保电池数',
              data: data.expiredData,
              backgroundColor: 'rgba(245, 108, 108, 0.8)',
              borderColor: '#F56C6C',
              borderWidth: 1
            },
            {
              label: '即将过保(30天内)',
              data: data.soonExpiredData,
              backgroundColor: 'rgba(230, 162, 60, 0.8)',
              borderColor: '#E6A23C',
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top'
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0
              }
            }
          }
        }
      })
    },
    handleWindowResize() {
      // 重绘所有图表
      Object.values(this.charts).forEach(chart => {
        if (chart) chart.resize()
      })
    }
  }
}
</script>

<style scoped>
.analysis-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.analysis-controls {
  display: flex;
  align-items: center;
}

.statistics-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
}

.stat-card {
  height: 100%;
}

.stat-item {
  padding: 15px;
}

.stat-label {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.stat-rate {
  font-size: 14px;
  color: #67C23A;
}

.stat-trend {
  font-size: 14px;
  display: inline-flex;
  align-items: center;
}

.trend-up {
  color: #F56C6C;
}

.trend-down {
  color: #67C23A;
}

.trend-flat {
  color: #909399;
}

.trend-compare {
  margin-left: 5px;
  color: #999;
}

.charts-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(550px, 1fr));
  gap: 20px;
}

.chart-card {
  height: 100%;
}

.chart-wrapper {
  width: 100%;
  height: 300px;
}
</style>
