<template>
  <div class="alarm-setting-container">
    <el-card>
      <div slot="header">
        <span>报警参数设置</span>
      </div>
      
      <el-form
        ref="alarmForm"
        :model="alarmForm"
        label-width="150px"
        size="small"
      >
        <el-form-item
          label="进楼报警灵敏度"
          prop="inBuildingSensitivity"
          :rules="[{ required: true, message: '请选择灵敏度', trigger: 'change' }]"
        >
          <el-select v-model="alarmForm.inBuildingSensitivity">
            <el-option label="低" value="1"></el-option>
            <el-option label="中" value="2"></el-option>
            <el-option label="高" value="3"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item
          label="入户报警灵敏度"
          prop="inHomeSensitivity"
          :rules="[{ required: true, message: '请选择灵敏度', trigger: 'change' }]"
        >
          <el-select v-model="alarmForm.inHomeSensitivity">
            <el-option label="低" value="1"></el-option>
            <el-option label="中" value="2"></el-option>
            <el-option label="高" value="3"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item
          label="连续报警间隔(秒)"
          prop="alarmInterval"
          :rules="[{ required: true, message: '请输入间隔时间', trigger: 'blur' }]"
        >
          <el-input
            v-model.number="alarmForm.alarmInterval"
            type="number"
            min="10"
            max="300"
          ></el-input>
        </el-form-item>
        
        <el-form-item
          label="报警推送方式"
          prop="pushMethods"
        >
          <el-checkbox-group v-model="alarmForm.pushMethods">
            <el-checkbox label="1">系统消息</el-checkbox>
            <el-checkbox label="2">短信通知</el-checkbox>
            <el-checkbox label="3">邮件通知</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        
        <el-form-item
          label="报警处理超时时间(分钟)"
          prop="timeout"
          :rules="[{ required: true, message: '请输入超时时间', trigger: 'blur' }]"
        >
          <el-input
            v-model.number="alarmForm.timeout"
            type="number"
            min="5"
            max="120"
          ></el-input>
        </el-form-item>
        
        <el-form-item
          label="设备离线报警阈值(分钟)"
          prop="offlineThreshold"
          :rules="[{ required: true, message: '请输入阈值', trigger: 'blur' }]"
        >
          <el-input
            v-model.number="alarmForm.offlineThreshold"
            type="number"
            min="5"
            max="120"
          ></el-input>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="submitForm">保存设置</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'AlarmSetting',
  data() {
    return {
      alarmForm: {
        inBuildingSensitivity: 2,
        inHomeSensitivity: 3,
        alarmInterval: 60,
        pushMethods: ['1', '2'],
        timeout: 30,
        offlineThreshold: 15
      }
    }
  },
  methods: {
    submitForm() {
      this.$refs.alarmForm.validate((valid) => {
        if (valid) {
          // 模拟保存设置
          setTimeout(() => {
            this.$message.success('报警参数设置保存成功')
          }, 500)
        }
      })
    },
    resetForm() {
      this.$refs.alarmForm.resetFields()
    }
  }
}
</script>

<style scoped>
.alarm-setting-container {
  padding: 15px;
}
</style>
    