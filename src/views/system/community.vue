<template>
  <div class="community-container">
    <el-card>
      <div slot="header">
        <span>小区管理</span>
      </div>
      
      <!-- 搜索区域 -->
      <el-row :gutter="20" class="search-row">
        <el-col :span="6">
          <el-input
            v-model="searchForm.name"
            placeholder="小区名称"
            clearable
            size="small"
          ></el-input>
        </el-col>
        <el-col :span="6">
          <el-input
            v-model="searchForm.address"
            placeholder="小区地址"
            clearable
            size="small"
          ></el-input>
        </el-col>
        <el-col :span="6">
          <el-button type="primary" size="small" @click="handleSearch">搜索</el-button>
          <el-button size="small" @click="handleReset">重置</el-button>
        </el-col>
      </el-row>
      
      <!-- 按钮区域 -->
      <el-row class="btn-row">
        <el-button type="primary" size="small" icon="el-icon-plus" @click="handleAdd">新增小区</el-button>
      </el-row>
      
      <!-- 小区表格 -->
      <el-table
        :data="communityList"
        border
        size="small"
        style="width: 100%; margin-top: 10px;"
      >
        <el-table-column
          type="selection"
          width="55"
        ></el-table-column>
        <el-table-column
          prop="id"
          label="ID"
          width="80"
        ></el-table-column>
        <el-table-column
          prop="name"
          label="小区名称"
        ></el-table-column>
        <el-table-column
          prop="address"
          label="小区地址"
        ></el-table-column>
        <el-table-column
          prop="contactPerson"
          label="联系人"
        ></el-table-column>
        <el-table-column
          prop="contactPhone"
          label="联系电话"
        ></el-table-column>
        <el-table-column
          prop="deviceCount"
          label="设备数量"
          width="100"
        ></el-table-column>
        <el-table-column
          label="操作"
          width="180"
        >
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="text" size="small" @click="handleView(scope.row)">查看</el-button>
            <el-button type="text" size="small" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pagination.pageNum"
        :page-sizes="[10, 20, 50]"
        :page-size="pagination.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
        style="margin-top: 15px; text-align: right;"
      ></el-pagination>
    </el-card>
    
    <!-- 新增/编辑弹窗 -->
    <el-dialog
      :title="formTitle"
      :visible.sync="dialogVisible"
      width="600px"
    >
      <el-form
        ref="communityForm"
        :model="communityForm"
        label-width="120px"
        size="small"
      >
        <el-form-item
          label="小区名称"
          prop="name"
          :rules="[{ required: true, message: '请输入小区名称', trigger: 'blur' }]"
        >
          <el-input v-model="communityForm.name"></el-input>
        </el-form-item>
        <el-form-item
          label="小区地址"
          prop="address"
          :rules="[{ required: true, message: '请输入小区地址', trigger: 'blur' }]"
        >
          <el-input v-model="communityForm.address"></el-input>
        </el-form-item>
        <el-form-item
          label="联系人"
          prop="contactPerson"
          :rules="[{ required: true, message: '请输入联系人', trigger: 'blur' }]"
        >
          <el-input v-model="communityForm.contactPerson"></el-input>
        </el-form-item>
        <el-form-item
          label="联系电话"
          prop="contactPhone"
          :rules="[{ required: true, message: '请输入联系电话', trigger: 'blur' }]"
        >
          <el-input v-model="communityForm.contactPhone"></el-input>
        </el-form-item>
        <el-form-item
          label="小区描述"
          prop="description"
        >
          <el-input
            v-model="communityForm.description"
            type="textarea"
            rows="4"
          ></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCommunityForm">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'CommunityManagement',
  data() {
    return {
      searchForm: {
        name: '',
        address: ''
      },
      communityList: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      dialogVisible: false,
      formTitle: '新增小区',
      communityForm: {
        id: '',
        name: '',
        address: '',
        contactPerson: '',
        contactPhone: '',
        description: ''
      }
    }
  },
  mounted() {
    this.loadCommunityList()
  },
  methods: {
    loadCommunityList() {
      // 模拟加载数据
      setTimeout(() => {
        this.communityList = [
          {
            id: 1,
            name: '阳光小区',
            address: '北京市朝阳区阳光路88号',
            contactPerson: '张经理',
            contactPhone: '13800138000',
            deviceCount: 30
          },
          {
            id: 2,
            name: '幸福家园',
            address: '北京市海淀区幸福路66号',
            contactPerson: '李经理',
            contactPhone: '13900139000',
            deviceCount: 20
          }
        ]
        this.pagination.total = 2
      }, 500)
    },
    handleSearch() {
      this.pagination.pageNum = 1
      this.loadCommunityList()
    },
    handleReset() {
      this.searchForm = {
        name: '',
        address: ''
      }
      this.pagination.pageNum = 1
      this.loadCommunityList()
    },
    handleAdd() {
      this.formTitle = '新增小区'
      this.communityForm = {
        id: '',
        name: '',
        address: '',
        contactPerson: '',
        contactPhone: '',
        description: ''
      }
      this.dialogVisible = true
    },
    handleEdit(row) {
      this.formTitle = '编辑小区'
      this.communityForm = { ...row }
      this.dialogVisible = true
    },
    handleView(row) {
      this.$message.info(`查看小区 ${row.name} 的详情`)
    },
    handleDelete(row) {
      this.$confirm(`确定要删除小区 ${row.name} 吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('删除成功')
        this.loadCommunityList()
      })
    },
    submitCommunityForm() {
      this.$refs.communityForm.validate((valid) => {
        if (valid) {
          this.dialogVisible = false
          this.$message.success(`${this.formTitle}成功`)
          this.loadCommunityList()
        }
      })
    },
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadCommunityList()
    },
    handleCurrentChange(val) {
      this.pagination.pageNum = val
      this.loadCommunityList()
    }
  }
}
</script>

<style scoped>
.search-row {
  margin-bottom: 15px;
}

.btn-row {
  margin-bottom: 10px;
  text-align: left;
}
</style>
    