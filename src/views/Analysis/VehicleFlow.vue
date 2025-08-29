<template>
  <div class="vehicle-flow-page">
    <el-page-header @back="handleBack" content="车辆流量分析"></el-page-header>
    <el-card>
      <div class="flow-content">
        <p>车辆流量分析展示区域</p>
        <!-- 后续可添加图表组件展示流量数据 -->
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'VehicleFlowPage',
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.vehicle-flow-page {
  padding: 20px;
}

.flow-content {
  padding: 20px;
}
</style>
    