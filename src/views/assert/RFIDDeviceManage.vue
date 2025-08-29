<template>
  <div class="rfid-device-manage">
    <el-card>
      <div class="search-bar">
        <el-input placeholder="设备编号/IP地址" v-model="searchForm.keyword" style="width: 300px" prefix-icon="el-icon-search"></el-input>
        <el-select v-model="searchForm.deviceType" placeholder="设备类型" style="width: 150px; margin-left: 10px">
          <el-option label="全部" value=""></el-option>
          <el-option label="RFID阅读器" value="reader"></el-option>
          <el-option label="RFID天线" value="antenna"></el-option>
        </el-select>
        <el-select v-model="searchForm.positionType" placeholder="安装位置" style="width: 150px; margin-left: 10px">
          <el-option label="全部" value=""></el-option>
          <el-option label="进楼通道" value="building_entrance"></el-option>
          <el-option label="电梯口" value="elevator"></el-option>
          <el-option label="单元门口" value="unit_door"></el-option>
        </el-select>
        <el-button type="primary" @click="handleSearch" style="margin-left: 10px">搜索</el-button>
        <el-button type="success" @click="handleAddDevice" style="margin-left: 10px">新增设备</el-button>
      </div>

      <el-table :data="deviceList" border style="width: 100%; margin-top: 15px">
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="deviceNo" label="设备编号" width="150"></el-table-column>
        <el-table-column prop="deviceType" label="设备类型" width="120">
          <template #default="scope">
            <el-tag :type="scope.row.deviceType === 'reader' ? 'primary' : 'success'">
              {{ scope.row.deviceType === 'reader' ? 'RFID阅读器' : 'RFID天线' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="ipAddress" label="IP地址" width="150"></el-table-column>
        <el-table-column prop="position" label="安装位置" width="180"></el-table-column>
        <el-table-column prop="positionType" label="位置类型" width="120">
          <template #default="scope">
            <el-tag :type="scope.row.positionType === 'building_entrance' ? 'info' : 
                       scope.row.positionType === 'elevator' ? 'warning' : 'primary'">
              {{ scope.row.positionType === 'building_entrance' ? '进楼通道' : 
                 scope.row.positionType === 'elevator' ? '电梯口' : '单元门口' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'online' ? 'success' : 'danger'">
              {{ scope.row.status === 'online' ? '在线' : '离线' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="lastActiveTime" label="最后活动时间" width="180"></el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="mini" @click="handleEditDevice(scope.row)">编辑</el-button>
            <el-button size="mini" type="danger" @click="handleDeleteDevice(scope.row.id)">删除</el-button>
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

    <!-- 设备表单弹窗 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="600px">
      <el-form ref="deviceForm" :model="deviceForm" :rules="deviceRules" label-width="120px">
        <el-form-item label="设备编号" prop="deviceNo">
          <el-input v-model="deviceForm.deviceNo" placeholder="请输入设备编号"></el-input>
        </el-form-item>
        <el-form-item label="设备类型" prop="deviceType">
          <el-select v-model="deviceForm.deviceType" placeholder="请选择设备类型">
            <el-option label="RFID阅读器" value="reader"></el-option>
            <el-option label="RFID天线" value="antenna"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="IP地址" prop="ipAddress">
          <el-input v-model="deviceForm.ipAddress" placeholder="请输入IP地址"></el-input>
        </el-form-item>
        <el-form-item label="端口号" prop="port" v-if="deviceForm.deviceType === 'reader'">
          <el-input v-model="deviceForm.port" placeholder="请输入端口号" type="number"></el-input>
        </el-form-item>
        <el-form-item label="安装位置" prop="position">
          <el-input v-model="deviceForm.position" placeholder="如：1号楼大厅入口"></el-input>
        </el-form-item>
        <el-form-item label="位置类型" prop="positionType">
          <el-select v-model="deviceForm.positionType" placeholder="请选择位置类型">
            <el-option label="进楼通道" value="building_entrance"></el-option>
            <el-option label="电梯口" value="elevator"></el-option>
            <el-option label="单元门口" value="unit_door"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="通信协议" prop="protocol" v-if="deviceForm.deviceType === 'reader'">
          <el-select v-model="deviceForm.protocol" placeholder="请选择通信协议">
            <el-option label="TCP/IP" value="tcpip"></el-option>
            <el-option label="RS232" value="rs232"></el-option>
            <el-option label="RS485" value="rs485"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="负责人" prop="manager">
          <el-input v-model="deviceForm.manager" placeholder="请输入负责人姓名"></el-input>
        </el-form-item>
        <el-form-item label="联系电话" prop="managerPhone">
          <el-input v-model="deviceForm.managerPhone" placeholder="请输入负责人联系电话"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveDevice">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getDeviceList, saveDevice, deleteDevice } from '@/api/device'

export default {
  name: 'RFIDDeviceManage',
  data() {
    return {
      searchForm: {
        keyword: '',
        deviceType: '',
        positionType: ''
      },
      deviceList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0,
      dialogVisible: false,
      dialogTitle: '新增设备',
      isAdd: true,
      deviceForm: {
        id: '',
        deviceNo: '',
        deviceType: 'reader',
        ipAddress: '',
        port: '',
        position: '',
        positionType: '',
        protocol: '',
        manager: '',
        managerPhone: ''
      },
      deviceRules: {
        deviceNo: [{ required: true, message: '请输入设备编号', trigger: 'blur' }],
        deviceType: [{ required: true, message: '请选择设备类型', trigger: 'change' }],
        ipAddress: [{ required: true, message: '请输入IP地址', trigger: 'blur' },
                   { pattern: /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/, 
                     message: '请输入正确的IP地址', trigger: 'blur' }],
        port: [{ required: true, message: '请输入端口号', trigger: 'blur' },
              { type: 'number', min: 1, max: 65535, message: '端口号必须在1-65535之间', trigger: 'blur' }],
        position: [{ required: true, message: '请输入安装位置', trigger: 'blur' }],
        positionType: [{ required: true, message: '请选择位置类型', trigger: 'change' }],
        protocol: [{ required: true, message: '请选择通信协议', trigger: 'change' }],
        manager: [{ required: true, message: '请输入负责人姓名', trigger: 'blur' }],
        managerPhone: [{ required: true, message: '请输入负责人联系电话', trigger: 'blur' },
                      { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }]
      }
    }
  },
  created() {
    this.loadDeviceList()
  },
  methods: {
    loadDeviceList() {
      const params = {
        page: this.currentPage,
        size: this.pageSize,
        keyword: this.searchForm.keyword,
        deviceType: this.searchForm.deviceType,
        positionType: this.searchForm.positionType
      }
      getDeviceList(params).then(res => {
        this.deviceList = res.data.records
        this.total = res.data.total
      }).catch(err => {
        this.$message.error('加载设备列表失败：' + err.message)
      })
    },
    handleSearch() {
      this.currentPage = 1
      this.loadDeviceList()
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.loadDeviceList()
    },
    handleCurrentChange(page) {
      this.currentPage = page
      this.loadDeviceList()
    },
    handleAddDevice() {
      this.isAdd = true
      this.dialogTitle = '新增设备'
      this.deviceForm = {
        id: '',
        deviceNo: '',
        deviceType: 'reader',
        ipAddress: '',
        port: '',
        position: '',
        positionType: '',
        protocol: '',
        manager: '',
        managerPhone: ''
      }
      this.dialogVisible = true
    },
    handleEditDevice(row) {
      this.isAdd = false
      this.dialogTitle = '编辑设备'
      this.deviceForm = { ...row }
      this.dialogVisible = true
    },
    handleSaveDevice() {
      this.$refs.deviceForm.validate(valid => {
        if (valid) {
          if (this.isAdd) {
            saveDevice(this.deviceForm).then(res => {
              this.$message.success('新增设备成功')
              this.dialogVisible = false
              this.loadDeviceList()
            }).catch(err => {
              this.$message.error('新增设备失败：' + err.message)
            })
          } else {
            updateDevice(this.deviceForm).then(res => {
              this.$message.success('编辑设备成功')
              this.dialogVisible = false
              this.loadDeviceList()
            }).catch(err => {
              this.$message.error('编辑设备失败：' + err.message)
            })
          }
        }
      })
    },
    handleDeleteDevice(id) {
      this.$confirm('确定要删除该设备吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteDevice(id).then(res => {
          this.$message.success('删除设备成功')
          this.loadDeviceList()
        }).catch(err => {
          this.$message.error('删除设备失败：' + err.message)
        })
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
