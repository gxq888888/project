<template>
  <div class="alarm-manage-container">
    <el-card>
      <div class="search-bar">
        <el-input placeholder="搜索报警内容/车牌号" v-model="searchForm.keyword" style="width: 300px" prefix-icon="el-icon-search"></el-input>
        <el-select v-model="searchForm.alarmType" placeholder="报警类型" style="width: 180px; margin-left: 10px">
          <el-option label="全部" value=""></el-option>
          <el-option label="车辆进楼" value="vehicle_in_building"></el-option>
          <el-option label="电池上楼" value="battery_in_home"></el-option>
          <el-option label="处置超期" value="handle_timeout"></el-option>
        </el-select>
        <el-select v-model="searchForm.status" placeholder="处理状态" style="width: 150px; margin-left: 10px">
          <el-option label="全部" value=""></el-option>
          <el-option label="未处理" value="unhandled"></el-option>
          <el-option label="处理中" value="processing"></el-option>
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
      </div>

      <el-table :data="alarmList" border style="width: 100%; margin-top: 15px">
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="alarmType" label="报警类型" width="120">
          <template #default="scope">
            <el-tag :type="scope.row.alarmType === 'battery_in_home' ? 'danger' : 'warning'">
              {{ getAlarmTypeName(scope.row.alarmType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="报警内容"></el-table-column>
        <el-table-column prop="position" label="发生位置" width="180"></el-table-column>
        <el-table-column prop="rfidCardNo" label="RFID卡号" width="180"></el-table-column>
        <el-table-column prop="plateNumber" label="车牌号" width="120"></el-table-column>
        <el-table-column prop="createTime" label="报警时间" width="180"></el-table-column>
        <el-table-column prop="status" label="处理状态" width="120">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'unhandled' ? 'danger' : 
                       scope.row.status === 'processing' ? 'warning' : 'success'">
              {{ getStatusName(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="handler" label="处理人" width="120"></el-table-column>
        <el-table-column label="操作" width="220">
          <template #default="scope">
            <el-button 
              size="mini" 
              type="primary" 
              @click="handleTakeOver(scope.row)"
              v-if="scope.row.status === 'unhandled'"
            >
              接手处理
            </el-button>
            <el-button 
              size="mini" 
              type="success" 
              @click="handleComplete(scope.row)"
              v-if="scope.row.status === 'processing'"
            >
              完成处理
            </el-button>
            <el-button 
              size="mini" 
              type="text" 
              @click="handleView(scope.row)"
              v-else
            >
              查看详情
            </el-button>
            <el-button 
              size="mini" 
              type="text" 
              @click="handleViewVideo(scope.row)"
              v-if="scope.row.hasVideo"
            >
              查看录像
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

    <!-- 处理弹窗 -->
    <el-dialog :title="`${getActionName()}报警`" :visible.sync="showProcessDialog" width="600px">
      <el-form ref="processForm" :model="processForm" :rules="processRules" label-width="100px">
        <el-form-item label="报警内容">
          <el-input v-model="currentAlarm.content" disabled type="textarea" rows="3"></el-input>
        </el-form-item>
        <el-form-item label="发生位置">
          <el-input v-model="currentAlarm.position" disabled></el-input>
        </el-form-item>
        <el-form-item label="RFID卡号">
          <el-input v-model="currentAlarm.rfidCardNo" disabled></el-input>
        </el-form-item>
        <el-form-item label="车牌号">
          <el-input v-model="currentAlarm.plateNumber" disabled></el-input>
        </el-form-item>
        <el-form-item label="报警时间">
          <el-input v-model="currentAlarm.createTime" disabled></el-input>
        </el-form-item>
        <el-form-item label="处理结果" prop="handleResult" v-if="currentAlarm.status !== 'unhandled'">
          <el-input v-model="processForm.handleResult" type="textarea" rows="4" placeholder="请输入处理结果"></el-input>
        </el-form-item>
        <el-form-item label="处理备注" prop="remark" v-if="currentAlarm.status === 'unhandled'">
          <el-input v-model="processForm.remark" type="textarea" rows="4" placeholder="请输入处理备注"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="showProcessDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitProcess">
          {{ currentAlarm.status === 'unhandled' ? '确认接手' : '提交结果' }}
        </el-button>
      </div>
    </el-dialog>

    <!-- 视频查看弹窗 -->
    <el-dialog title="现场录像" :visible.sync="showVideoDialog" width="800px">
      <div class="video-container" v-if="currentAlarm.videoUrl">
        <video :src="currentAlarm.videoUrl" controls width="100%" height="450px">
          您的浏览器不支持视频播放
        </video>
      </div>
      <div v-else class="no-video">
        暂无相关录像
      </div>
      <div slot="footer">
        <el-button @click="showVideoDialog = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getAlarmList, updateAlarmStatus } from '@/api/alarm'
import { getUserInfo } from '@/api/user'

export default {
  name: 'AlarmManage',
  data() {
    return {
      searchForm: {
        keyword: '',
        alarmType: '',
        status: '',
        dateRange: []
      },
      alarmList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0,
      showProcessDialog: false,
      showVideoDialog: false,
      currentAlarm: {},
      processForm: {
        handleResult: '',
        remark: ''
      },
      processRules: {
        handleResult: [{ required: true, message: '请输入处理结果', trigger: 'blur' }],
        remark: [{ required: true, message: '请输入处理备注', trigger: 'blur' }]
      },
      currentUser: {}
    }
  },
  created() {
    this.loadCurrentUser()
    this.loadAlarmList()
  },
  methods: {
    loadCurrentUser() {
      getUserInfo().then(res => {
        this.currentUser = res.data
      }).catch(err => {
        console.error('获取当前用户信息失败：', err)
      })
    },
    loadAlarmList() {
      const params = {
        page: this.currentPage,
        size: this.pageSize,
        keyword: this.searchForm.keyword,
        alarmType: this.searchForm.alarmType,
        status: this.searchForm.status,
        startTime: this.searchForm.dateRange && this.searchForm.dateRange[0] ? this.formatDate(this.searchForm.dateRange[0]) : '',
        endTime: this.searchForm.dateRange && this.searchForm.dateRange[1] ? this.formatDate(this.searchForm.dateRange[1]) : ''
      }
      getAlarmList(params).then(res => {
        this.alarmList = res.data.records
        this.total = res.data.total
      }).catch(err => {
        this.$message.error('加载报警列表失败：' + err.message)
      })
    },
    formatDate(date) {
      if (!date) return ''
      const d = new Date(date)
      return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`
    },
    getAlarmTypeName(type) {
      const typeMap = {
        'vehicle_in_building': '车辆进楼',
        'battery_in_home': '电池上楼',
        'handle_timeout': '处置超期'
      }
      return typeMap[type] || type
    },
    getStatusName(status) {
      const statusMap = {
        'unhandled': '未处理',
        'processing': '处理中',
        'handled': '已处理'
      }
      return statusMap[status] || status
    },
    getActionName() {
      if (!this.currentAlarm.id) return ''
      return this.currentAlarm.status === 'unhandled' ? '接手处理' : 
             this.currentAlarm.status === 'processing' ? '完成处理' : '查看'
    },
    handleSearch() {
      this.currentPage = 1
      this.loadAlarmList()
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.loadAlarmList()
    },
    handleCurrentChange(page) {
      this.currentPage = page
      this.loadAlarmList()
    },
    handleTakeOver(row) {
      this.currentAlarm = { ...row }
      this.processForm = {
        remark: ''
      }
      this.showProcessDialog = true
    },
    handleComplete(row) {
      this.currentAlarm = { ...row }
      this.processForm = {
        handleResult: row.handleResult || ''
      }
      this.showProcessDialog = true
    },
    handleView(row) {
      this.currentAlarm = { ...row }
      this.processForm = {
        handleResult: row.handleResult || '',
        remark: row.remark || ''
      }
      this.showProcessDialog = true
    },
    handleViewVideo(row) {
      this.currentAlarm = { ...row }
      this.showVideoDialog = true
    },
    handleSubmitProcess() {
      this.$refs.processForm.validate(valid => {
        if (valid) {
          const updateData = { ...this.processForm }
          if (this.currentAlarm.status === 'unhandled') {
            updateData.status = 'processing'
            updateData.handlerId = this.currentUser.id
            updateData.handler = this.currentUser.name
          } else if (this.currentAlarm.status === 'processing') {
            updateData.status = 'handled'
            updateData.handleTime = new Date().toISOString()
          }
          
          updateAlarmStatus(this.currentAlarm.id, updateData).then(res => {
            this.$message.success('操作成功')
            this.showProcessDialog = false
            this.loadAlarmList()
          }).catch(err => {
            this.$message.error('操作失败：' + err.message)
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
.video-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
}
.no-video {
  text-align: center;
  padding: 50px 0;
  color: #999;
}
</style>
