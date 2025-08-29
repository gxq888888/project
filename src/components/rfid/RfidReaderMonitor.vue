<template>
  <div class="rfid-reader-monitor">
    <el-card>
      <div slot="header" class="clearfix">
        <span>RFID阅读器监控</span>
        <el-button 
          style="float: right; padding: 3px 0" 
          type="text" 
          @click="refreshDevices"
        >
          刷新
        </el-button>
      </div>
      
      <el-table
        :data="devices"
        border
        size="small"
        style="width: 100%; margin-bottom: 10px"
      >
        <el-table-column
          prop="id"
          label="设备ID"
          width="100"
        ></el-table-column>
        <el-table-column
          prop="name"
          label="设备名称"
        ></el-table-column>
        <el-table-column
          prop="location"
          label="安装位置"
        ></el-table-column>
        <el-table-column
          prop="statusText"
          label="状态"
          width="100"
        >
          <template slot-scope="scope">
            <el-tag 
              :type="scope.row.status === 'online' ? 'success' : 'danger'"
            >
              {{ scope.row.statusText }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="lastActive"
          label="最后活动时间"
          width="160"
        ></el-table-column>
        <el-table-column
          prop="readCount"
          label="今日读取量"
          width="120"
        ></el-table-column>
        <el-table-column
          label="操作"
          width="180"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              @click="showDeviceDetail(scope.row)"
            >
              详情
            </el-button>
            <el-button
              size="mini"
              type="text"
              :disabled="scope.row.status === 'online'"
              @click="controlDevice(scope.row.id, 'start')"
            >
              启动
            </el-button>
            <el-button
              size="mini"
              type="text"
              :disabled="scope.row.status === 'offline'"
              @click="controlDevice(scope.row.id, 'stop')"
            >
              停止
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import { parseDeviceStatus } from '@/utils/rfidParser'

export default {
  name: 'RfidReaderMonitor',
  data() {
    return {
      devices: []
    }
  },
  computed: {
    ...mapState('rfid', ['deviceStatus'])
  },
  mounted() {
    this.refreshDevices()
  },
  methods: {
    ...mapActions('rfid', ['fetchDevices', 'controlDevice']),
    
    async refreshDevices() {
      const res = await this.fetchDevices()
      // 解析设备状态
      this.devices = res.data.map(device => {
        const status = this.deviceStatus[device.id] || { status: 'offline' }
        return {
          ...device,
          ...parseDeviceStatus({ ...status, deviceId: device.id })
        }
      })
    },
    
    showDeviceDetail(device) {
      this.$router.push({
        path: `/rfid-system/device-detail/${device.id}`,
        query: { name: device.name }
      })
    }
  },
  watch: {
    deviceStatus: {
      deep: true,
      handler() {
        // 当设备状态变化时更新列表
        this.refreshDevices()
      }
    }
  }
}
</script>

<style scoped>
.rfid-reader-monitor {
  padding: 10px;
}
</style>