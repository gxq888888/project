<template>
  <div class="alarm-analysis-page">
    <el-page-header @back="handleBack" content="报警分析"></el-page-header>
    <el-card>
      <div class="analysis-content">
        <p>报警数据分析展示区域</p>
        <!-- 后续可添加图表组件展示分析结果 -->
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'AlarmAnalysisPage',
  methods: {
    handleBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.alarm-analysis-page {
  padding: 20px;
}

.analysis-content {
  padding: 20px;
}
</style>
    