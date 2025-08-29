<template>
  <div class="alarm-history-page">
    <el-page-header @back="handleBack" content="报警历史"></el-page-header>
    <el-card>
      <alarm-history></alarm-history>
    </el-card>
  </div>
</template>

<script>
import AlarmHistory from '@/components/alarm/AlarmHistory'

export default {
  name: 'AlarmHistoryPage',
  components: { AlarmHistory },
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.alarm-history-page {
  padding: 20px;
}
</style>
    