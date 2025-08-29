<template>
  <div class="tag-management-page">
    <el-page-header @back="handleBack" content="标签管理"></el-page-header>
    <el-card>
      <!-- 搜索和新增按钮 -->
      <div class="search-bar">
        <el-input placeholder="RFID卡号/标签类型" v-model="searchKey" style="width: 300px"></el-input>
        <el-button type="primary" @click="handleAddTag">新增标签</el-button>
      </div>

      <!-- 标签列表 -->
      <el-table :data="tagList" border style="margin-top: 15px">
        <el-table-column prop="id" label="ID"></el-table-column>
        <el-table-column prop="rfidCardNo" label="RFID卡号"></el-table-column>
        <el-table-column prop="tagType" label="标签类型">
          <template #default="scope">
            <el-tag :type="scope.row.tagType === 'battery' ? 'warning' : 'success'">
              {{ scope.row.tagType === 'battery' ? '电池标签' : '车辆标签' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="vehicleInfo.plateNumber" label="关联车辆"></el-table-column>
        <el-table-column prop="status" label="状态"></el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-button size="mini" @click="handleEditTag(scope.row)">编辑</el-button>
            <el-button size="mini" @click="handleBindVehicle(scope.row)">绑定车辆</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑标签弹窗 -->
    <el-dialog :visible.sync="dialogVisible" :title="dialogTitle">
      <el-form :model="tagForm">
        <el-form-item label="RFID卡号" prop="rfidCardNo">
          <el-input v-model="tagForm.rfidCardNo"></el-input>
        </el-form-item>
        <el-form-item label="标签类型" prop="tagType">
          <el-select v-model="tagForm.tagType">
            <el-option label="车辆标签" value="vehicle"></el-option>
            <el-option label="电池标签" value="battery"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveTag">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchKey: '',
      tagList: [], // 从API获取标签列表
      dialogVisible: false,
      dialogTitle: '新增标签',
      tagForm: { rfidCardNo: '', tagType: 'vehicle' }
    }
  },
  mounted() {
    this.loadTagList() // 加载标签数据
  },
  methods: {
    handleBack() { this.$router.go(-1) },
    loadTagList() {
      // 调用API获取标签列表，示例：
      this.$api.tag.getList().then(res => { this.tagList = res.data })
    },
    handleAddTag() { /* 打开新增弹窗 */ },
    handleEditTag(row) { /* 打开编辑弹窗 */ },
    handleBindVehicle(row) { /* 绑定车辆逻辑 */ },
    saveTag() { /* 保存标签逻辑 */ }
  }
}
</script>