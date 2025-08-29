<template>
  <div class="device-management-page">
    <el-page-header @back="handleBack" content="设备管理"></el-page-header>
    <el-card>
      <rfid-reader-monitor></rfid-reader-monitor>
    </el-card>
  </div>
</template>

<script>
import RfidReaderMonitor from '@/components/rfid/RfidReaderMonitor'

export default {
  name: 'DeviceManagementPage',
  components: { RfidReaderMonitor },
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.device-management-page {
  padding: 20px;
}
</style>
    