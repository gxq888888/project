<template>
  <div class="alert-manage-container">
    <el-card>
      <div class="search-bar">
        <el-input placeholder="搜索预警内容" v-model="searchForm.keyword" style="width: 300px" prefix-icon="el-icon-search"></el-input>
        <el-select v-model="searchForm.alertType" placeholder="预警类型" style="width: 180px; margin-left: 10px">
          <el-option label="全部" value=""></el-option>
          <el-option label="车辆过期" value="vehicle_expire"></el-option>
          <el-option label="电池过保" value="battery_expire"></el-option>
          <el-option label="车辆年检" value="vehicle_inspection"></el-option>
          <el-option label="设备故障" value="device_fault"></el-option>
        </el-select>
        <el-select v-model="searchForm.status" placeholder="处理状态" style="width: 150px; margin-left: 10px">
          <el-option label="全部" value=""></el-option>
          <el-option label="未处理" value="unhandled"></el-option>
          <el-option label="已处理" value="handled"></el-option>
        </el-select>
        <el-date-picker
          v-model="searchForm.dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          style="margin-left: 10px"
        ></el-date-picker>
        <el-button type="primary" @click="handleSearch" style="margin-left: 10px">搜索</el-button>
        <el-button type="warning" @click="handleMarkAllRead" style="margin-left: 10px" v-if="hasUnread">
          标记全部已读
        </el-button>
      </div>

      <el-table :data="alertList" border style="width: 100%; margin-top: 15px">
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="alertType" label="预警类型" width="120">
          <template #default="scope">
            <el-tag :type="getAlertTypeTagType(scope.row.alertType)">
              {{ getAlertTypeName(scope.row.alertType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="预警内容"></el-table-column>
        <el-table-column prop="relatedObject" label="关联对象" width="180">
          <template #default="scope">
            <span>{{ scope.row.relatedObject || '-' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="预警时间" width="180"></el-table-column>
        <el-table-column prop="status" label="处理状态" width="120">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'unhandled' ? 'warning' : 'success'">
              {{ scope.row.status === 'unhandled' ? '未处理' : '已处理' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="handler" label="处理人" width="120"></el-table-column>
        <el-table-column prop="handleTime" label="处理时间" width="180"></el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button 
              size="mini" 
              type="primary" 
              @click="handleProcess(scope.row)"
              v-if="scope.row.status === 'unhandled'"
            >
              处理
            </el-button>
            <el-button 
              size="mini" 
              type="text" 
              @click="handleView(scope.row)"
              v-else
            >
              查看详情
            </el-button>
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

    <!-- 预警处理弹窗 -->
    <el-dialog :title="`处理${getAlertTypeName(currentAlert.alertType)}预警`" :visible.sync="showProcessDialog" width="600px">
      <el-form ref="processForm" :model="processForm" :rules="processRules" label-width="100px">
        <el-form-item label="预警内容">
          <el-input v-model="currentAlert.content" disabled type="textarea" rows="3"></el-input>
        </el-form-item>
        <el-form-item label="关联对象">
          <el-input v-model="currentAlert.relatedObject" disabled></el-input>
        </el-form-item>
        <el-form-item label="预警时间">
          <el-input v-model="currentAlert.createTime" disabled></el-input>
        </el-form-item>
        <el-form-item label="处理结果" prop="handleResult">
          <el-input v-model="processForm.handleResult" type="textarea" rows="4" placeholder="请输入处理结果"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="showProcessDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitProcess">提交处理</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getAlertList, updateAlertStatus, batchUpdateAlertStatus } from '@/api/alert'

export default {
  name: 'AlertManage',
  data() {
    return {
      searchForm: {
        keyword: '',
        alertType: '',
        status: '',
        dateRange: []
      },
      alertList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0,
      hasUnread: false,
      showProcessDialog: false,
      currentAlert: {},
      processForm: {
        handleResult: ''
      },
      processRules: {
        handleResult: [{ required: true, message: '请输入处理结果', trigger: 'blur' }]
      }
    }
  },
  created() {
    this.loadAlertList()
  },
  methods: {
    loadAlertList() {
      const params = {
        page: this.currentPage,
        size: this.pageSize,
        keyword: this.searchForm.keyword,
        alertType: this.searchForm.alertType,
        status: this.searchForm.status,
        startTime: this.searchForm.dateRange && this.searchForm.dateRange[0] ? this.formatDate(this.searchForm.dateRange[0]) : '',
        endTime: this.searchForm.dateRange && this.searchForm.dateRange[1] ? this.formatDate(this.searchForm.dateRange[1]) : ''
      }
      getAlertList(params).then(res => {
        this.alertList = res.data.records
        this.total = res.data.total
        // 检查是否有未处理的预警
        this.hasUnread = this.alertList.some(item => item.status === 'unhandled')
      }).catch(err => {
        this.$message.error('加载预警列表失败：' + err.message)
      })
    },
    formatDate(date) {
      if (!date) return ''
      const d = new Date(date)
      return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`
    },
    getAlertTypeName(type) {
      const typeMap = {
        'vehicle_expire': '车辆过期',
        'battery_expire': '电池过保',
        'vehicle_inspection': '车辆年检',
        'device_fault': '设备故障'
      }
      return typeMap[type] || type
    },
    getAlertTypeTagType(type) {
      const typeMap = {
        'vehicle_expire': 'warning',
        'battery_expire': 'danger',
        'vehicle_inspection': 'info',
        'device_fault': 'warning'
      }
      return typeMap[type] || 'info'
    },
    handleSearch() {
      this.currentPage = 1
      this.loadAlertList()
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.loadAlertList()
    },
    handleCurrentChange(page) {
      this.currentPage = page
      this.loadAlertList()
    },
    handleMarkAllRead() {
      this.$confirm('确定要标记全部预警为已读吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {
        batchUpdateAlertStatus({ status: 'handled' }).then(res => {
          this.$message.success('标记成功')
          this.loadAlertList()
        }).catch(err => {
          this.$message.error('标记失败：' + err.message)
        })
      })
    },
    handleProcess(row) {
      this.currentAlert = { ...row }
      this.processForm = {
        handleResult: ''
      }
      this.showProcessDialog = true
    },
    handleView(row) {
      this.currentAlert = { ...row }
      this.processForm = {
        handleResult: row.handleResult || ''
      }
      this.showProcessDialog = true
    },
    handleSubmitProcess() {
      this.$refs.processForm.validate(valid => {
        if (valid) {
          updateAlertStatus(this.currentAlert.id, {
            status: 'handled',
            handleResult: this.processForm.handleResult
          }).then(res => {
            this.$message.success('处理成功')
            this.showProcessDialog = false
            this.loadAlertList()
          }).catch(err => {
            this.$message.error('处理失败：' + err.message)
          })
        }
      })
    }
  }
}
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}
</style>
