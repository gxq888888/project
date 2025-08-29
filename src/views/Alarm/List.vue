<template>
  <div class="alarm-list-page">
    <el-page-header @back="handleBack" content="报警列表"></el-page-header>
    <el-card>
      <div class="alarm-list-content">
        <alarm-history></alarm-history>
      </div>
    </el-card>
  </div>
</template>

<script>
import AlarmHistory from '@/components/alarm/AlarmHistory'

export default {
  name: 'AlarmListPage',
  components: { AlarmHistory },
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.alarm-list-page {
  padding: 20px;
}
</style>
    