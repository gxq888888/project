<template>
  <div class="in-building-container">
    <el-card>
      <div slot="header">
        <span>电动车进楼记录</span>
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
            <el-option label="一号楼入口监测器" value="1"></el-option>
            <el-option label="二号楼入口监测器" value="2"></el-option>
            <el-option label="三号楼入口监测器" value="3"></el-option>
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
        <el-col :span="6">
          <el-button type="primary" size="small" @click="handleSearch">搜索</el-button>
          <el-button size="small" @click="handleReset">重置</el-button>
          <el-button type="success" size="small" @click="handleExport">导出</el-button>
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
          prop="location"
          label="进楼位置"
        ></el-table-column>
        <el-table-column
          prop="detectTime"
          label="检测时间"
          width="160"
        ></el-table-column>
        <el-table-column
          label="是否报警"
          width="100"
        ><el-table-column>
        </el-table-column
         prop="rfidTag"
         label="RFID标签"
          width="160"
         ></el-table-column>
        <el-table-column
        prop="vehicleInfo"
         label="车辆信息"
         >
          <template slot-scope="scope">
      <div>{{ scope.row.vehicleBrand }} {{ scope.row.vehicleModel }}</div>
      <div style="font-size: 12px;color: #666;">{{ scope.row.plateNumber }}</div>
        </template>
       </el-table-column>
        <el-table-column
          prop="imageUrl"
          label="现场图片"
          width="120"
        >
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="viewImage(scope.row)">查看</el-button>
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
  name: 'InBuilding',
  data() {
    return {
      searchForm: {
        deviceId: '',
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
            id: 1001,
            deviceName: '一号楼入口监测器',
            location: '1号楼单元门口',
            detectTime: '2025-08-10 08:15:32',
            isAlarm: true,
            imageUrl: ''
          },
          {
            id: 1002,
            deviceName: '二号楼入口监测器',
            location: '2号楼单元门口',
            detectTime: '2025-08-10 09:22:15',
            isAlarm: false,
            imageUrl: ''
          },
          {
            id: 1003,
            deviceName: '一号楼入口监测器',
            location: '1号楼单元门口',
            detectTime: '2025-08-10 10:05:47',
            isAlarm: true,
            imageUrl: ''
          }
        ]
        this.pagination.total = 86
      }, 500)
    },
    handleSearch() {
      this.pagination.pageNum = 1
      this.loadRecordList()
    },
    handleReset() {
      this.searchForm = {
        deviceId: '',
        dateRange: []
      }
      this.pagination.pageNum = 1
      this.loadRecordList()
    },
    handleExport() {
      this.$message.success('数据导出成功')
    },
    viewImage(row) {
      // 查看图片逻辑
      this.$message.info('查看图片: ' + row.id)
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
    