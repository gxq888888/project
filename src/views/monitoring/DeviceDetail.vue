<template>
  <div class="device-detail-container">
    <el-card>
      <div slot="header">
        <span>设备详情</span>
        <el-button
          type="text"
          @click="$router.go(-1)"
          style="float: right;"
        >返回</el-button>
      </div>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form label-width="120px" size="small">
            <el-form-item label="设备编号">
              <el-input v-model="deviceInfo.deviceNo" disabled></el-input>
            </el-form-item>
            <el-form-item label="设备名称">
              <el-input v-model="deviceInfo.name"></el-input>
            </el-form-item>
            <el-form-item label="所属小区">
              <el-select v-model="deviceInfo.communityId">
                <el-option label="阳光小区" value="1"></el-option>
                <el-option label="幸福家园" value="2"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="安装位置">
              <el-input v-model="deviceInfo.location"></el-input>
            </el-form-item>
            <el-form-item label="设备状态">
              <el-tag v-if="deviceInfo.status === 1" type="success">在线</el-tag>
              <el-tag v-else type="danger">离线</el-tag>
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :span="12">
          <el-form label-width="120px" size="small">
            <el-form-item label="安装时间">
              <el-date-picker
                v-model="deviceInfo.installTime"
                type="datetime"
                format="yyyy-MM-dd HH:mm:ss"
                value-format="yyyy-MM-dd HH:mm:ss"
                disabled
              ></el-date-picker>
            </el-form-item>
            <el-form-item label="最后活动时间">
              <el-input v-model="deviceInfo.lastActiveTime" disabled></el-input>
            </el-form-item>
            <el-form-item label="固件版本">
              <el-input v-model="deviceInfo.version" disabled></el-input>
            </el-form-item>
            <el-form-item label="备注信息">
              <el-input
                v-model="deviceInfo.remark"
                type="textarea"
                rows="4"
              ></el-input>
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
      
      <div style="text-align: center; margin-top: 20px;">
        <el-button type="primary" @click="handleSave">保存修改</el-button>
        <el-button @click="$router.go(-1)">取消</el-button>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'DeviceDetail',
  data() {
    return {
      deviceInfo: {
        id: this.$route.params.id,
        deviceNo: '',
        name: '',
        communityId: '',
        communityName: '',
        location: '',
        status: 1,
        installTime: '',
        lastActiveTime: '',
        version: '',
        remark: ''
      }
    }
  },
  mounted() {
    this.loadDeviceDetail()
  },
  methods: {
    loadDeviceDetail() {
      // 模拟加载设备详情
      setTimeout(() => {
        this.deviceInfo = {
          id: this.$route.params.id,
          deviceNo: `EV-202300${this.$route.params.id}`,
          name: `${this.$route.params.id}号楼入口监测器`,
          communityId: '1',
          communityName: '阳光小区',
          location: `${this.$route.params.id}号楼单元门口`,
          status: 1,
          installTime: '2025-06-15 09:30:00',
          lastActiveTime: '2025-08-10 14:30:22',
          version: 'v1.2.0',
          remark: '负责监测电动车进楼情况'
        }
      }, 500)
    },
    handleSave() {
      this.$message.success('设备信息保存成功')
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
.device-detail-container {
  padding: 15px;
}
</style>
    