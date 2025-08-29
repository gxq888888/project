<template>
  <div class="real-time-monitor-page">
    <el-page-header @back="handleBack" content="实时监控"></el-page-header>
    <el-card>
      <div class="monitor-content">
        <p>实时监控数据展示区域</p>
        <rfid-tag-scanner></rfid-tag-scanner>
      </div>
    </el-card>
  </div>
</template>

<script>
import RfidTagScanner from '@/components/rfid/RfidTagScanner'

export default {
  name: 'RealTimeMonitorPage',
  components: { RfidTagScanner },
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.real-time-monitor-page {
  padding: 20px;
}

.monitor-content {
  padding: 10px;
}
</style>
    