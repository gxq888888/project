<template>
  <div class="rfid-tag-scanner">
    <el-card>
      <div slot="header">
        <span>RFID标签扫描</span>
      </div>
      <!-- RFID标签扫描内容区域 -->
      <p>RFID标签扫描数据将在这里显示</p>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'RfidTagScanner',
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
.rfid-tag-scanner {
  padding: 10px;
}
</style>
    