<template>
  <div class="alarm-statistics-page">
    <el-page-header @back="handleBack" content="报警统计"></el-page-header>
    <el-card>
      <div class="statistics-content">
        <p>报警统计数据展示区域</p>
        <!-- 后续可添加图表组件展示统计数据 -->
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'AlarmStatisticsPage',
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.alarm-statistics-page {
  padding: 20px;
}

.statistics-content {
  padding: 20px;
}
</style>
    