<template>
  <el-card>
    <div slot="header">RFID白名单管理</div>
    
    <!-- 操作区 -->
    <el-row class="search-row">
      <el-col :span="6">
        <el-input v-model="searchKey" placeholder="搜索RFID卡号/备注" clearable size="small" />
      </el-col>
      <el-col :span="2">
        <el-button type="primary" size="small" @click="handleAdd">新增</el-button>
      </el-col>
    </el-row>
    
    <!-- 白名单表格 -->
    <el-table :data="whiteList" border size="small">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="rfidCardNo" label="RFID卡号" />
      <el-table-column prop="vehicleInfo" label="关联车辆" />
      <el-table-column prop="validUntil" label="有效期至" />
      <el-table-column prop="remark" label="备注" />
      <el-table-column label="操作" width="120">
        <template #default="scope">
          <el-button type="text" size="small" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="text" size="small" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script>
export default {
  data() {
    return {
      searchKey: '',
      whiteList: []
    }
  },
  mounted() {
    this.loadWhiteList();
  },
  methods: {
    loadWhiteList() {
      this.$store.dispatch('monitoring/getRfidWhiteList', {
        keyword: this.searchKey
      }).then(res => {
        this.whiteList = res;
      });
    },
    handleAdd() {
      // 打开新增弹窗逻辑
    },
    handleEdit(row) {
      // 打开编辑弹窗逻辑
    },
    handleDelete(row) {
      this.$confirm('确定删除该白名单？').then(() => {
        this.$store.dispatch('monitoring/deleteRfidWhiteList', row.id).then(() => {
          this.$message.success('删除成功');
          this.loadWhiteList();
        });
      });
    }
  }
}
</script>