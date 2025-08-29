<template>
  <div class="alarm-record-container">
    <el-card>
      <div slot="header">
        <span>报警记录</span>
      </div>
      
      <!-- 搜索区域 -->
      <el-row :gutter="20" class="search-row">
        <el-col :span="6">
          <el-select
            v-model="searchForm.alarmType"
            placeholder="报警类型"
            clearable
            size="small"
          >
            <el-option label="进楼报警" value="1"></el-option>
            <el-option label="入户报警" value="2"></el-option>
            <el-option label="设备异常" value="3"></el-option>
          </el-select>
        </el-col>
        <el-col :span="6">
          <el-select
            v-model="searchForm.handleStatus"
            placeholder="处理状态"
            clearable
            size="small"
          >
            <el-option label="未处理" value="0"></el-option>
            <el-option label="处理中" value="1"></el-option>
            <el-option label="已处理" value="2"></el-option>
          </el-select>
        </el-col>
        <el-col :span="8">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            size="small"
          ></el-date-picker>
        </el-col>
        <el-col :span="4">
          <el-button type="primary" size="small" @click="handleSearch">搜索</el-button>
          <el-button size="small" @click="handleReset">重置</el-button>
        </el-col>
      </el-row>
      
      <!-- 按钮区域 -->
      <el-row class="btn-row">
        <el-button type="success" size="small" @click="handleExport">导出数据</el-button>
      </el-row>
      
      <!-- 报警表格 -->
      <el-table
        :data="alarmList"
        border
        size="small"
        style="width: 100%; margin-top: 10px;"
      >
        <el-table-column
          prop="alarmNo"
          label="报警编号"
          width="120"
        ></el-table-column>
        <el-table-column
          label="报警类型"
          width="100"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.alarmType === 1" type="danger">进楼报警</el-tag>
            <el-tag v-if="scope.row.alarmType === 2" type="warning">入户报警</el-tag>
            <el-tag v-if="scope.row.alarmType === 3" type="info">设备异常</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="deviceName"
          label="关联设备"
        ></el-table-column>
        <el-table-column
          prop="location"
          label="报警位置"
        ></el-table-column>
        <el-table-column
          prop="alarmTime"
          label="报警时间"
          width="160"
        ></el-table-column>
        <el-table-column
          label="处理状态"
          width="100"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.handleStatus === 0" type="danger">未处理</el-tag>
            <el-tag v-if="scope.row.handleStatus === 1" type="warning">处理中</el-tag>
            <el-tag v-if="scope.row.handleStatus === 2" type="success">已处理</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="160"
        >
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)">详情</el-button>
            <el-button 
              type="text" 
              size="small" 
              @click="handleHandle(scope.row)"
              v-if="scope.row.handleStatus !== 2"
            >处理</el-button>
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
    
    <!-- 处理弹窗 -->
    <el-dialog
      title="处理报警"
      :visible.sync="handleDialogVisible"
      width="500px"
    >
      <el-form ref="handleForm" :model="handleForm" label-width="80px" size="small">
        <el-form-item label="处理结果" required>
          <el-radio-group v-model="handleForm.result">
            <el-radio label="1">已处理，问题解决</el-radio>
            <el-radio label="2">已通知业主移走</el-radio>
            <el-radio label="3">现场无异常</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="处理备注">
          <el-input
            v-model="handleForm.remark"
            type="textarea"
            rows="4"
          ></el-input>
        </el-form-item>
        <el-form-item label="处理人">
          <el-input v-model="handleForm.operator" disabled></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitHandle">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'AlarmRecord',
  data() {
    return {
      searchForm: {
        alarmType: '',
        handleStatus: '',
        dateRange: []
      },
      alarmList: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      handleDialogVisible: false,
      currentAlarm: null,
      handleForm: {
        result: '',
        remark: '',
        operator: 'admin'
      }
    }
  },
  mounted() {
    this.loadAlarmList()
  },
  methods: {
    loadAlarmList() {
      // 模拟加载数据
      setTimeout(() => {
        this.alarmList = [
          {
            id: 1,
            alarmNo: 'ALM-20230810001',
            alarmType: 1,
            deviceName: '一号楼入口监测器',
            location: '1号楼单元门口',
            alarmTime: '2025-08-10 08:15:32',
            handleStatus: 2
          },
          {
            id: 2,
            alarmNo: 'ALM-20230810002',
            alarmType: 2,
            deviceName: '一号楼入户监测器',
            location: '1号楼302室',
            alarmTime: '2025-08-10 13:45:10',
            handleStatus: 0
          },
          {
            id: 3,
            alarmNo: 'ALM-20230810003',
            alarmType: 3,
            deviceName: '三号楼入口监测器',
            location: '3号楼单元门口',
            alarmTime: '2025-08-10 14:20:05',
            handleStatus: 1
          }
        ]
        this.pagination.total = 42
      }, 500)
    },
    handleSearch() {
      this.pagination.pageNum = 1
      this.loadAlarmList()
    },
    handleReset() {
      this.searchForm = {
        alarmType: '',
        handleStatus: '',
        dateRange: []
      }
      this.pagination.pageNum = 1
      this.loadAlarmList()
    },
    handleExport() {
      this.$message.success('报警记录导出成功')
    },
    handleDetail(row) {
      this.$router.push(`/monitoring/alarm-detail/${row.id}`)
    },
    handleHandle(row) {
      this.currentAlarm = row
      this.handleForm = {
        result: '',
        remark: '',
        operator: 'admin'
      }
      this.handleDialogVisible = true
    },
    submitHandle() {
      this.handleDialogVisible = false
      this.$message.success('报警处理成功')
      this.loadAlarmList()
    },
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadAlarmList()
    },
    handleCurrentChange(val) {
      this.pagination.pageNum = val
      this.loadAlarmList()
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
    
