<template>
  <div class="user-manage-container">
    <el-card>
      <div class="search-bar">
        <el-input placeholder="搜索用户名" v-model="searchForm.username" style="width: 200px" prefix-icon="el-icon-search"></el-input>
        <el-select v-model="searchForm.userLevel" placeholder="选择人员层级" style="width: 180px; margin-left: 10px">
          <el-option label="一级人员" value="1"></el-option>
          <el-option label="二级人员" value="2"></el-option>
          <el-option label="基础人员" value="3"></el-option>
        </el-select>
        <el-button type="primary" @click="handleSearch" style="margin-left: 10px">搜索</el-button>
        <el-button type="success" @click="handleAddUser" style="margin-left: 10px">新增用户</el-button>
      </div>

      <el-table :data="userList" border style="width: 100%; margin-top: 15px">
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="username" label="用户名" width="120"></el-table-column>
        <el-table-column prop="name" label="姓名" width="120"></el-table-column>
        <el-table-column prop="userLevel" label="人员层级" width="120">
          <template #default="scope">
            <el-tag :type="scope.row.userLevel === '1' ? 'primary' : scope.row.userLevel === '2' ? 'success' : 'info'">
              {{ scope.row.userLevel === '1' ? '一级人员' : scope.row.userLevel === '2' ? '二级人员' : '基础人员' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="buildingInfo" label="楼栋信息" width="180"></el-table-column>
        <el-table-column prop="carCount" label="关联车辆数" width="120"></el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-switch v-model="scope.row.status" active-color="#13ce66" inactive-color="#ff4949" @change="handleStatusChange(scope.row)"></el-switch>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="mini" @click="handleEditUser(scope.row)">编辑</el-button>
            <el-button size="mini" type="danger" @click="handleDeleteUser(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[10, 20, 50]"
        :page-size="pageSize"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        style="margin-top: 15px; text-align: right"
      ></el-pagination>
    </el-card>

    <!-- 用户表单弹窗 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="500px">
      <el-form ref="userForm" :model="userForm" :rules="userRules" label-width="100px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="userForm.username" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="userForm.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="人员层级" prop="userLevel">
          <el-select v-model="userForm.userLevel" placeholder="请选择人员层级">
            <el-option label="一级人员" value="1"></el-option>
            <el-option label="二级人员" value="2"></el-option>
            <el-option label="基础人员" value="3"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="楼栋信息" prop="buildingInfo">
          <el-input v-model="userForm.buildingInfo" placeholder="如：1号楼3单元"></el-input>
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="userForm.phone" placeholder="请输入联系电话"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password" v-if="isAdd">
          <el-input v-model="userForm.password" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveUser">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getUserList, saveUser, deleteUser, updateUserStatus } from '@/api/user'

export default {
  name: 'UserManage',
  data() {
    return {
      searchForm: {
        username: '',
        userLevel: ''
      },
      userList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0,
      dialogVisible: false,
      dialogTitle: '新增用户',
      isAdd: true,
      userForm: {
        id: '',
        username: '',
        name: '',
        userLevel: '',
        buildingInfo: '',
        phone: '',
        password: ''
      },
      userRules: {
        username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
        name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        userLevel: [{ required: true, message: '请选择人员层级', trigger: 'change' }],
        buildingInfo: [{ required: true, message: '请输入楼栋信息', trigger: 'blur' }],
        phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' },
                { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' },
                  { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }]
      }
    }
  },
  created() {
    this.loadUserList()
  },
  methods: {
    loadUserList() {
      const params = {
        page: this.currentPage,
        size: this.pageSize,
        username: this.searchForm.username,
        userLevel: this.searchForm.userLevel
      }
      getUserList(params).then(res => {
        this.userList = res.data.records
        this.total = res.data.total
      }).catch(err => {
        this.$message.error('加载用户列表失败：' + err.message)
      })
    },
    handleSearch() {
      this.currentPage = 1
      this.loadUserList()
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.loadUserList()
    },
    handleCurrentChange(page) {
      this.currentPage = page
      this.loadUserList()
    },
    handleAddUser() {
      this.isAdd = true
      this.dialogTitle = '新增用户'
      this.userForm = {
        username: '',
        name: '',
        userLevel: '',
        buildingInfo: '',
        phone: '',
        password: ''
      }
      this.dialogVisible = true
    },
    handleEditUser(row) {
      this.isAdd = false
      this.dialogTitle = '编辑用户'
      this.userForm = {
        id: row.id,
        username: row.username,
        name: row.name,
        userLevel: row.userLevel,
        buildingInfo: row.buildingInfo,
        phone: row.phone,
        password: ''
      }
      this.dialogVisible = true
    },
    handleSaveUser() {
      this.$refs.userForm.validate(valid => {
        if (valid) {
          if (this.isAdd) {
            saveUser(this.userForm).then(res => {
              this.$message.success('新增用户成功')
              this.dialogVisible = false
              this.loadUserList()
            }).catch(err => {
              this.$message.error('新增用户失败：' + err.message)
            })
          } else {
            updateUser(this.userForm).then(res => {
              this.$message.success('编辑用户成功')
              this.dialogVisible = false
              this.loadUserList()
            }).catch(err => {
              this.$message.error('编辑用户失败：' + err.message)
            })
          }
        }
      })
    },
    handleDeleteUser(id) {
      this.$confirm('确定要删除该用户吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteUser(id).then(res => {
          this.$message.success('删除用户成功')
          this.loadUserList()
        }).catch(err => {
          this.$message.error('删除用户失败：' + err.message)
        })
      })
    },
    handleStatusChange(row) {
      updateUserStatus(row.id, row.status).then(res => {
        this.$message.success('状态更新成功')
      }).catch(err => {
        row.status = !row.status // 失败时回滚状态
        this.$message.error('状态更新失败：' + err.message)
      })
    }
  }
}
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
}
</style>
