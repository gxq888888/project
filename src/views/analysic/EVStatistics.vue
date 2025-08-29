<template>
  <div class="ev-statistics-container">
    <el-card>
      <div slot="header">
        <span>电动车流量统计</span>
      </div>
      
      <!-- 筛选区域 -->
      <el-row :gutter="20" class="filter-row">
        <el-col :span="6">
          <el-select
            v-model="filterForm.communityId"
            placeholder="选择小区"
            clearable
            size="small"
          >
            <el-option label="阳光小区" value="1"></el-option>
            <el-option label="幸福家园" value="2"></el-option>
          </el-select>
        </el-col>
        <el-col :span="8">
          <el-date-picker
            v-model="filterForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            size="small"
          ></el-date-picker>
        </el-col>
        <el-col :span="4">
          <el-button type="primary" size="small" @click="handleQuery">查询</el-button>
          <el-button type="success" size="small" @click="handleExport">导出数据</el-button>
        </el-col>
      </el-row>
      
      <!-- 图表区域 -->
      <div class="chart-container">
        <el-row :gutter="20">
          <el-col :span="24">
            <div class="chart-wrapper">
              <img src="https://picsum.photos/1200/400?random=2" alt="电动车流量统计图表" style="width: 100%; height: 100%; object-fit: contain;">
            </div>
          </el-col>
        </el-row>
      </div>
      
      <!-- 数据表格 -->
      <el-table
        :data="statisticsList"
        border
        size="small"
        style="width: 100%; margin-top: 20px;"
      >
        <el-table-column
          prop="date"
          label="日期"
          width="120"
        ></el-table-column>
        <el-table-column
          prop="inBuildingCount"
          label="进楼次数"
          width="100"
        ></el-table-column>
        <el-table-column
          prop="inHomeCount"
          label="入户次数"
          width="100"
        ></el-table-column>
        <el-table-column
          prop="alarmCount"
          label="报警次数"
          width="100"
        ></el-table-column>
        <el-table-column
          prop="handleCount"
          label="处理次数"
          width="100"
        ></el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'EVStatistics',
  data() {
    return {
      filterForm: {
        communityId: '',
        dateRange: []
      },
      statisticsList: []
    }
  },
  mounted() {
    this.loadStatisticsData()
  },
  methods: {
    loadStatisticsData() {
      // 模拟加载数据
      setTimeout(() => {
        const today = new Date()
        this.statisticsList = Array.from({length: 7}, (_, i) => {
          const date = new Date(today)
          date.setDate(today.getDate() - (6 - i))
          return {
            date: date.toLocaleDateString(),
            inBuildingCount: Math.floor(Math.random() * 50) + 50,
            inHomeCount: Math.floor(Math.random() * 20) + 5,
            alarmCount: Math.floor(Math.random() * 30) + 10,
            handleCount: Math.floor(Math.random() * 30) + 5
          }
        })
      }, 500)
    },
    handleQuery() {
      this.loadStatisticsData()
      this.$message.info('查询电动车流量统计数据')
    },
    handleExport() {
      this.$message.success('电动车流量统计数据导出成功')
    }
  }
}
</script>

<style scoped>
.filter-row {
  margin-bottom: 15px;
}

.chart-container {
  margin-top: 20px;
}

.chart-wrapper {
  width: 100%;
  height: 400px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  overflow: hidden;
}
</style>
    