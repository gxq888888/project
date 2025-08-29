<template>
  <div class="device-list-container">
    <el-card>
      <div slot="header">
        <span>监测设备列表</span>
      </div>
      
      <!-- 搜索区域 -->
      <el-row :gutter="20" class="search-row">
        <el-col :span="6">
          <el-input
            v-model="searchForm.deviceNo"
            placeholder="设备编号"
            clearable
            size="small"
          ></el-input>
        </el-col>
        <el-col :span="6">
          <el-select
            v-model="searchForm.status"
            placeholder="设备状态"
            clearable
            size="small"
          >
            <el-option label="在线" value="1"></el-option>
            <el-option label="离线" value="0"></el-option>
          </el-select>
        </el-col>
        <el-col :span="6">
          <el-button type="primary" size="small" @click="handleSearch">搜索</el-button>
          <el-button size="small" @click="handleReset">重置</el-button>
        </el-col>
      </el-row>
      
      <!-- 按钮区域 -->
      <el-row class="btn-row">
        <el-button type="primary" size="small" icon="el-icon-plus">新增设备</el-button>
      </el-row>
      
      <!-- 设备表格 -->
      <el-table
        :data="deviceList"
        border
        size="small"
        style="width: 100%; margin-top: 10px;"
      >
        <el-table-column
          type="selection"
          width="55"
        ></el-table-column>
        <el-table-column
          prop="deviceNo"
          label="设备编号"
          width="120"
        ></el-table-column>
        <el-table-column
          prop="name"
          label="设备名称"
        ></el-table-column>
        <el-table-column
          prop="communityName"
          label="所属小区"
        ></el-table-column>
        <el-table-column
          prop="location"
          label="安装位置"
        ></el-table-column>
        <el-table-column
          label="设备状态"
          width="100"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status === 1" type="success">在线</el-tag>
            <el-tag v-else type="danger">离线</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="lastActiveTime"
          label="最后活动时间"
          width="160"
        ></el-table-column>
        <el-table-column
          label="操作"
          width="180"
        >
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleDetail(scope.row)">详情</el-button>
            <el-button type="text" size="small" @click="handleEdit(scope.row)">编辑</el-button>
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
  </div>
</template>

<script>
export default {
  name: 'DeviceList',
  data() {
    return {
      searchForm: {
        deviceNo: '',
        status: ''
      },
      deviceList: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      }
    }
  },
  mounted() {
    this.loadDeviceList()
  },
  methods: {
    loadDeviceList() {
      // 模拟加载数据
      setTimeout(() => {
        this.deviceList = [
          {
            id: 1,
            deviceNo: 'EV-2023001',
            name: '一号楼入口监测器',
            communityName: '阳光小区',
            location: '1号楼单元门口',
            status: 1,
            lastActiveTime: '2023-08-10 14:30:22'
          },
          {
            id: 2,
            deviceNo: 'EV-2023002',
            name: '二号楼入口监测器',
            communityName: '阳光小区',
            location: '2号楼单元门口',
            status: 1,
            lastActiveTime: '2023-08-10 14:25:10'
          },
          {
            id: 3,
            deviceNo: 'EV-2023003',
            name: '三号楼入口监测器',
            communityName: '阳光小区',
            location: '3号楼单元门口',
            status: 0,
            lastActiveTime: '2023-08-10 10:15:33'
          }
        ]
        this.pagination.total = 30
      }, 500)
    },
    handleSearch() {
      this.pagination.pageNum = 1
      this.loadDeviceList()
    },
    handleReset() {
      this.searchForm = {
        deviceNo: '',
        status: ''
      }
      this.pagination.pageNum = 1
      this.loadDeviceList()
    },
    handleDetail(row) {
      this.$router.push(`/monitoring/device-detail/${row.id}`)
    },
    handleEdit(row) {
      // 编辑逻辑
    },
    handleDelete(row) {
      // 删除逻辑
    },
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadDeviceList()
    },
    handleCurrentChange(val) {
      this.pagination.pageNum = val
      this.loadDeviceList()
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
    
