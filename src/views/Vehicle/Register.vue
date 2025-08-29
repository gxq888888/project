<template>
  <div class="vehicle-register-page">
    <el-page-header @back="handleBack" content="车辆登记"></el-page-header>
    <el-card>
      <div class="register-form">
        <p>车辆登记表单区域</p>
        <!-- 后续可添加车辆登记表单 -->
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'VehicleRegisterPage',
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.vehicle-register-page {
  padding: 20px;
}

.register-form {
  padding: 20px;
}
</style>
    