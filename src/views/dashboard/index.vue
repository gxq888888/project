<template>
  <div class="dashboard-container">
    <el-card>
      <div slot="header">
        <span>电动车监测系统总览</span>
      </div>
      
      <!-- 数据统计卡片 -->
      <el-row :gutter="20" class="stat-cards">
        <el-col :xs="12" :sm="6" class="stat-card">
          <div class="card-content">
            <div class="card-title">在线设备数</div>
            <div class="card-value">{{ onlineDeviceCount }}</div>
            <div class="card-desc">
              <span>总设备: {{ totalDeviceCount }}</span>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6" class="stat-card">
          <div class="card-content">
            <div class="card-title">今日进楼记录</div>
            <div class="card-value">{{ todayInBuildingCount }}</div>
            <div class="card-desc">
              <span>异常: {{ todayAbnormalCount }}</span>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6" class="stat-card">
          <div class="card-content">
            <div class="card-title">今日报警数</div>
            <div class="card-value">{{ todayAlarmCount }}</div>
            <div class="card-desc">
              <span>未处理: {{ unhandledAlarmCount }}</span>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6" class="stat-card">
          <div class="card-content">
            <div class="card-title">覆盖楼栋数</div>
            <div class="card-value">{{ buildingCount }}</div>
            <div class="card-desc">
              <span>小区: {{ communityCount }}</span>
            </div>
          </div>
        </el-col>
      </el-row>
      
      <!-- 图表区域 -->
      <el-row :gutter="20" class="charts-area">
        <el-col :xs="24" :md="12" class="chart-card">
          <div class="chart-header">近7天报警趋势</div>
          <div class="chart-content">
            <el-progress type="line" percentage="0" hidden></el-progress>
            <!-- 这里将由ECharts填充 -->
            <div class="chart-placeholder">报警趋势图表</div>
          </div>
        </el-col>
        <el-col :xs="24" :md="12" class="chart-card">
          <div class="chart-header">报警类型分布</div>
          <div class="chart-content">
            <el-progress type="line" percentage="0" hidden></el-progress>
            <!-- 这里将由ECharts填充 -->
            <div class="chart-placeholder">报警类型饼图</div>
          </div>
        </el-col>
      </el-row>
      
      <!-- 最近报警记录 -->
      <div class="recent-alarms">
        <div class="section-title">最近报警记录</div>
        <el-table
          :data="recentAlarms"
          border
          size="small"
          style="width: 100%;"
        >
          <el-table-column
            prop="alarmTime"
            label="报警时间"
            width="160"
          ></el-table-column>
          <el-table-column
            prop="location"
            label="位置"
          ></el-table-column>
          <el-table-column
            prop="type"
            label="类型"
            width="100"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.type === 'inBuilding'" type="danger">进楼报警</el-tag>
              <el-tag v-if="scope.row.type === 'inHome'" type="warning">入户报警</el-tag>
              <el-tag v-if="scope.row.type === 'device'" type="info">设备异常</el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="status"
            label="状态"
            width="100"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.status === 'pending'" type="danger">未处理</el-tag>
              <el-tag v-if="scope.row.status === 'processing'" type="warning">处理中</el-tag>
              <el-tag v-if="scope.row.status === 'completed'" type="success">已处理</el-tag>
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            width="80"
          >
            <template slot-scope="scope">
              <el-button type="text" size="small" @click="handleViewAlarm(scope.row)">查看</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'DashboardIndex',
  data() {
    return {
      // 统计数据
      onlineDeviceCount: 42,
      totalDeviceCount: 45,
      todayInBuildingCount: 18,
      todayAbnormalCount: 3,
      todayAlarmCount: 5,
      unhandledAlarmCount: 2,
      buildingCount: 12,
      communityCount: 2,
      
      // 最近报警记录
      recentAlarms: [
        {
          id: 1,
          alarmTime: '2023-08-11 09:23:45',
          location: '1号楼3单元门口',
          type: 'inBuilding',
          status: 'pending'
        },
        {
          id: 2,
          alarmTime: '2023-08-11 08:15:22',
          location: '2号楼1单元电梯内',
          type: 'inHome',
          status: 'processing'
        },
        {
          id: 3,
          alarmTime: '2023-08-11 07:50:10',
          location: '1号楼2单元门口',
          type: 'device',
          status: 'completed'
        },
        {
          id: 4,
          alarmTime: '2023-08-10 23:12:36',
          location: '3号楼1单元门口',
          type: 'inBuilding',
          status: 'completed'
        }
      ]
    }
  },
  mounted() {
    // 模拟数据加载
    this.loadDashboardData()
  },
  methods: {
    loadDashboardData() {
      // 实际项目中这里会调用API获取数据
      console.log('加载仪表盘数据...')
      
      // 模拟定时刷新
      this.refreshTimer = setInterval(() => {
        console.log('刷新仪表盘数据')
      }, 30000)
    },
    handleViewAlarm(alarm) {
      this.$router.push(`/monitoring/alarm-detail/${alarm.id}`)
    }
  },
  beforeDestroy() {
    // 清除定时器
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer)
    }
  }
}
</script>

<style scoped>
.stat-cards {
  margin: 20px 0;
}

.stat-card {
  margin-bottom: 15px;
}

.card-content {
  background: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
  height: 100%;
}

.card-title {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.card-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.card-desc {
  font-size: 12px;
  color: #999;
}

.charts-area {
  margin: 20px 0;
}

.chart-card {
  background: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 15px;
}

.chart-header {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}

.chart-content {
  height: 250px;
  position: relative;
}

.chart-placeholder {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #999;
}

.recent-alarms {
  margin: 20px 0;
}

.section-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}
</style>
    