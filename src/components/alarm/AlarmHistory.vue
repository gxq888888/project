<template>
  <div class="alarm-history-component">
    <el-card>
      <div slot="header">报警历史记录</div>
      <!-- 报警历史内容区域 -->
      <p>报警历史数据将在这里显示</p>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'AlarmHistory',
  data() {
    return {
      // 后续可添加数据属性
    }
  },
  methods: {
    // 后续可添加方法
  }
}
</script>

<style scoped>
.alarm-history-component {
  padding: 10px;
}
</style>
    