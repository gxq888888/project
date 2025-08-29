<template>
  <div class="device-detail-page">
    <el-page-header @back="handleBack" :content="`设备详情 - ${deviceId}`"></el-page-header>
    <el-card>
      <div class="device-info">
        <p>设备ID: {{ deviceId }}</p>
        <p>设备名称: {{ deviceName }}</p>
        <p>设备状态: <el-tag type="success">在线</el-tag></p>
        <p>安装位置: {{ location }}</p>
        <!-- 其他设备详情信息 -->
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'DeviceDetailPage',
  data() {
    return {
      deviceId: this.$route.params.id,
      deviceName: this.$route.query.name || '未知设备',
      location: '未知位置'
    }
  },
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.device-detail-page {
  padding: 20px;
}

.device-info {
  padding: 20px;
  line-height: 2;
}
</style>
    