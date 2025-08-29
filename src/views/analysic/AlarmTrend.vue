<template>
  <div class="alarm-trend-container">
    <el-card>
      <div slot="header">
        <span>报警趋势分析</span>
      </div>
      
      <!-- 筛选区域 -->
      <el-row :gutter="20" class="filter-row">
        <el-col :span="6">
          <el-select
            v-model="filterForm.alarmType"
            placeholder="报警类型"
            clearable
            size="small"
          >
            <el-option label="全部类型" value=""></el-option>
            <el-option label="进楼报警" value="1"></el-option>
            <el-option label="入户报警" value="2"></el-option>
            <el-option label="设备异常" value="3"></el-option>
          </el-select>
        </el-col>
        <el-col :span="6">
          <el-select
            v-model="filterForm.period"
            placeholder="统计周期"
            size="small"
          >
            <el-option label="近7天" value="7"></el-option>
            <el-option label="近30天" value="30"></el-option>
            <el-option label="近90天" value="90"></el-option>
          </el-select>
        </el-col>
        <el-col :span="6">
          <el-button type="primary" size="small" @click="handleQuery">查询</el-button>
          <el-button type="success" size="small" @click="handleExport">导出图表</el-button>
        </el-col>
      </el-row>
      
      <!-- 图表区域 -->
      <div class="chart-container">
        <el-row :gutter="20">
          <el-col :span="24">
            <div class="chart-wrapper">
              <!-- 这里使用Element UI的图表组件或ECharts -->
              <div class="chart-placeholder">
                <img src="https://picsum.photos/1200/400" alt="报警趋势图表" style="width: 100%; height: 100%; object-fit: contain;">
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'AlarmTrend',
  data() {
    return {
      filterForm: {
        alarmType: '',
        period: '30'
      }
    }
  },
  methods: {
    handleQuery() {
      this.$message.info('查询报警趋势数据')
    },
    handleExport() {
      this.$message.success('图表导出成功')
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

.chart-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f9f9f9;
}
</style>
    