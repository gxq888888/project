<template>
  <div class="in-home-container">
    <el-card>
      <div slot="header">
        <span>电动车入户记录</span>
      </div>
      
      <!-- 搜索区域 -->
      <el-row :gutter="20" class="search-row">
        <el-col :span="6">
          <el-select
            v-model="searchForm.deviceId"
            placeholder="选择设备"
            clearable
            size="small"
          >
            <el-option label="一号楼入户监测器" value="11"></el-option>
            <el-option label="二号楼入户监测器" value="12"></el-option>
            <el-option label="三号楼入户监测器" value="13"></el-option>
          </el-select>
        </el-col>
        <el-col :span="6">
          <el-input
            v-model="searchForm.roomNo"
            placeholder="房间号"
            clearable
            size="small"
          ></el-input>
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
      
      <!-- 记录表格 -->
      <el-table
        :data="recordList"
        border
        size="small"
        style="width: 100%; margin-top: 10px;"
      >
        <el-table-column
          prop="id"
          label="记录ID"
          width="80"
        ></el-table-column>
        <el-table-column
          prop="deviceName"
          label="监测设备"
        ></el-table-column>
        <el-table-column
          prop="roomNo"
          label="房间号"
          width="100"
        ></el-table-column>
        <el-table-column
          prop="detectTime"
          label="检测时间"
          width="160"
        ></el-table-column>
        <el-table-column
          label="是否报警"
          width="100"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.isAlarm" type="danger">是</el-tag>
            <el-tag v-else type="success">否</el-tag>
          </template>
        </el-table-column>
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
  </div>
</template>

<script>
export default {
  name: 'InHome',
  data() {
    return {
      searchForm: {
        deviceId: '',
        roomNo: '',
        rfidCardNo: '',
        dateRange: []
      },
      recordList: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      }
    }
  },
  mounted() {
    this.loadRecordList()
  },
  methods: {
    loadRecordList() {
      // 模拟加载数据
      setTimeout(() => {
        this.recordList = [
          {
            id: 2001,
            deviceName: '一号楼入户监测器',
            roomNo: '101',
            detectTime: '2025-08-10 11:30:22',
            isAlarm: true,
            handleStatus: 2
          },
          {
            id: 2002,
            deviceName: '一号楼入户监测器',
            roomNo: '302',
            detectTime: '2025-08-10 13:45:10',
            isAlarm: true,
            handleStatus: 0
          },
          {
            id: 2003,
            deviceName: '二号楼入户监测器',
            roomNo: '201',
            detectTime: '2025-08-10 15:12:55',
            isAlarm: true,
            handleStatus: 1
          }
        ]
        this.pagination.total = 28
      }, 500)
    },
    handleSearch() {
      this.pagination.pageNum = 1
      this.loadRecordList()
    },
    handleReset() {
      this.searchForm = {
        deviceId: '',
        roomNo: '',
        dateRange: []
      }
      this.pagination.pageNum = 1
      this.loadRecordList()
    },
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadRecordList()
    },
    handleCurrentChange(val) {
      this.pagination.pageNum = val
      this.loadRecordList()
    }
  }
}
</script>

<style scoped>
.search-row {
  margin-bottom: 15px;
}
</style>
    