<template>
  <div class="alarm-detail-container">
    <el-card>
      <div slot="header">
        <span>报警详情</span>
        <el-button
          type="text"
          @click="$router.go(-1)"
          style="float: right;"
        >返回</el-button>
      </div>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form label-width="120px" size="small">
            <el-form-item label="报警编号">
              <el-input v-model="alarmInfo.alarmNo" disabled></el-input>
            </el-form-item>
            <el-form-item label="报警类型">
              <el-input v-model="alarmTypeText" disabled></el-input>
            </el-form-item>
            <el-form-item label="关联设备">
              <el-input v-model="alarmInfo.deviceName" disabled></el-input>
            </el-form-item>
            <el-form-item label="报警位置">
              <el-input v-model="alarmInfo.location" disabled></el-input>
            </el-form-item>
            <el-form-item label="报警时间">
              <el-input v-model="alarmInfo.alarmTime" disabled></el-input>
            </el-form-item>
            <el-form-item label="处理状态">
              <el-input v-model="handleStatusText" disabled></el-input>
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :span="12">
          <el-form label-width="120px" size="small">
            <el-form-item label="报警图片">
              <div class="image-container">
                <el-image
                  src="https://picsum.photos/400/300"
                  alt="报警现场图片"
                  fit="contain"
                ></el-image>
              </div>
            </el-form-item>
            <el-form-item label="处理结果" v-if="alarmInfo.handleStatus !== 0">
              <el-input v-model="alarmInfo.handleResult" disabled></el-input>
            </el-form-item>
            <el-form-item label="处理备注" v-if="alarmInfo.handleStatus !== 0">
              <el-input
                v-model="alarmInfo.handleRemark"
                type="textarea"
                rows="3"
                disabled
              ></el-input>
            </el-form-item>
            <el-form-item label="处理人" v-if="alarmInfo.handleStatus !== 0">
              <el-input v-model="alarmInfo.operator" disabled></el-input>
            </el-form-item>
            <el-form-item label="处理时间" v-if="alarmInfo.handleStatus !== 0">
              <el-input v-model="alarmInfo.handleTime" disabled></el-input>
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
      
      <div style="text-align: center; margin-top: 20px;" v-if="alarmInfo.handleStatus === 0">
        <el-button type="primary" @click="handleAlarm">处理报警</el-button>
        <el-button @click="$router.go(-1)">返回</el-button>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'AlarmDetail',
  data() {
    return {
      alarmInfo: {
        id: this.$route.params.id,
        alarmNo: '',
        alarmType: 1,
        deviceName: '',
        location: '',
        alarmTime: '',
        handleStatus: 0,
        handleResult: '',
        handleRemark: '',
        operator: '',
        handleTime: ''
      }
    }
  },
  computed: {
    alarmTypeText() {
      const typeMap = {
        1: '进楼报警',
        2: '入户报警',
        3: '设备异常'
      }
      return typeMap[this.alarmInfo.alarmType] || '未知类型'
    },
    handleStatusText() {
      const statusMap = {
        0: '未处理',
        1: '处理中',
        2: '已处理'
      }
      return statusMap[this.alarmInfo.handleStatus] || '未知状态'
    }
  },
  mounted() {
    this.loadAlarmDetail()
  },
  methods: {
    loadAlarmDetail() {
      // 模拟加载详情
      setTimeout(() => {
        this.alarmInfo = {
          id: this.$route.params.id,
          alarmNo: `ALM-2023081000${this.$route.params.id}`,
          alarmType: this.$route.params.id % 3 + 1,
          deviceName: this.$route.params.id % 2 === 0 
            ? '一号楼入口监测器' 
            : '一号楼入户监测器',
          location: this.$route.params.id % 2 === 0 
            ? '1号楼单元门口' 
            : '1号楼302室',
          alarmTime: '2023-08-10 13:45:10',
          handleStatus: this.$route.params.id % 3,
          handleResult: this.$route.params.id % 3 > 0 ? '已通知业主移走' : '',
          handleRemark: this.$route.params.id % 3 > 0 ? '已联系业主，同意移至指定区域' : '',
          operator: this.$route.params.id % 3 > 0 ? '物业管理员' : '',
          handleTime: this.$route.params.id % 3 > 0 ? '2023-08-10 14:30:00' : ''
        }
      }, 500)
    },
    handleAlarm() {
      this.$router.push(`/monitoring/alarm-record`)
      this.$message.success('跳转至报警处理页面')
    }
  }
}
</script>

<style scoped>
.alarm-detail-container {
  padding: 15px;
}

.image-container {
  width: 100%;
  height: 200px;
  border: 1px solid #e8e8e8;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
    