<template>
  <div class="vehicle-list-page">
    <el-page-header @back="handleBack" content="车辆列表"></el-page-header>
    <el-card>
      <div class="vehicle-list">
        <p>车辆信息列表展示区域</p>
        <!-- 后续可添加车辆列表相关功能 -->
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'VehicleListPage',
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.vehicle-list-page {
  padding: 20px;
}

.vehicle-list {
  padding: 20px;
}
</style>
    