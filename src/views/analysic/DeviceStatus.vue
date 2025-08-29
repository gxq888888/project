<template>
  <div class="device-status-container">
    <el-card>
      <div slot="header">
        <span>设备状态分析</span>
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
        <el-col :span="6">
          <el-button type="primary" size="small" @click="handleQuery">查询</el-button>
          <el-button type="success" size="small" @click="handleExport">导出数据</el-button>
        </el-col>
      </el-row>
      
      <!-- 统计卡片 -->
      <el-row :gutter="20" class="stat-row">
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-title">设备总数</div>
            <div class="stat-value">50</div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-title">在线设备</div>
            <div class="stat-value">42</div>
            <div class="stat-desc">在线率: 84%</div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-title">离线设备</div>
            <div class="stat-value">8</div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-title">故障设备</div>
            <div class="stat-value">2</div>
          </div>
        </el-col>
      </el-row>
      
      <!-- 图表区域 -->
      <div class="chart-container">
        <el-row :gutter="20">
          <el-col :span="12">
            <div class="chart-wrapper">
              <img src="https://picsum.photos/600/400" alt="设备状态分布图表" style="width: 100%; height: 100%; object-fit: contain;">
            </div>
          </el-col>
          <el-col :span="12">
            <div class="chart-wrapper">
              <img src="https://picsum.photos/600/400?random=1" alt="设备在线率趋势图表" style="width: 100%; height: 100%; object-fit: contain;">
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'DeviceStatus',
  data() {
    return {
      filterForm: {
        communityId: ''
      }
    }
  },
  methods: {
    handleQuery() {
      this.$message.info('查询设备状态数据')
    },
    handleExport() {
      this.$message.success('设备状态数据导出成功')
    }
  }
}
</script>

<style scoped>
.filter-row {
  margin-bottom: 15px;
}

.stat-row {
  margin-bottom: 20px;
}

.stat-card {
  background: #f5f7fa;
  border-radius: 4px;
  padding: 15px;
  text-align: center;
}

.stat-title {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.stat-desc {
  font-size: 12px;
  color: #999;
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
    