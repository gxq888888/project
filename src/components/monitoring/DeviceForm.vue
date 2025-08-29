<!-- 设备表单组件 -->
<template>
  <el-dialog
    :title="formData.id ? '编辑设备' : '新增设备'"
    :visible.sync="visible"
    width="500px"
    :close-on-click-modal="false"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="100px"
      size="small"
    >
      <el-form-item label="设备编号" prop="deviceNo">
        <el-input
          v-model="formData.deviceNo"
          placeholder="请输入设备编号"
          :disabled="formData.id"
        />
      </el-form-item>
      <el-form-item label="设备名称" prop="name">
        <el-input
          v-model="formData.name"
          placeholder="请输入设备名称"
        />
      </el-form-item>
      <el-form-item label="所属小区" prop="communityId">
        <el-select
          v-model="formData.communityId"
          placeholder="请选择所属小区"
        >
          <el-option
            v-for="item in communityList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="安装位置" prop="location">
        <el-input
          v-model="formData.location"
          placeholder="请输入安装位置"
        />
      </el-form-item>
      <el-form-item label="监测类型" prop="monitorType">
        <el-radio-group v-model="formData.monitorType">
          <el-radio label="1">进楼监测</el-radio>
          <el-radio label="2">入户监测</el-radio>
          <el-radio label="3">综合监测</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="IP地址" prop="ipAddress">
        <el-input
          v-model="formData.ipAddress"
          placeholder="请输入设备IP地址"
        />
      </el-form-item>
      <el-form-item label="端口号" prop="port">
        <el-input
          v-model="formData.port"
          placeholder="请输入端口号"
          type="number"
        />
      </el-form-item>
      
      <!-- 新增RFID相关配置项 -->
      <el-form-item label="RFID读卡器IP" prop="rfidIp">
        <el-input
          v-model="formData.rfidIp"
          placeholder="请输入RFID读卡器IP地址"
        />
      </el-form-item>
      <el-form-item label="RFID读卡器端口" prop="rfidPort">
        <el-input
          v-model="formData.rfidPort"
          placeholder="请输入RFID读卡器端口"
          type="number"
        />
      </el-form-item>
      <el-form-item label="RFID识别距离(cm)" prop="rfidDistance">
        <el-slider
          v-model="formData.rfidDistance"
          :min="50"
          :max="500"
          :step="10"
        />
      </el-form-item>
      
      <el-form-item label="设备状态" prop="status" v-if="formData.id">
        <el-select v-model="formData.status">
          <el-option label="在线" value="1" />
          <el-option label="离线" value="0" />
          <el-option label="故障" value="2" />
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { mapActions } from "vuex";
import { showLoading, showMessage } from "@/utils";

export default {
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    formData: {
      type: Object,
      default: () => ({
        // 初始化RFID相关字段
        rfidIp: '',
        rfidPort: '',
        rfidDistance: 100
      })
    },
    communityList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      rules: {
        deviceNo: [
          { required: true, message: "请输入设备编号", trigger: "blur" },
          { max: 50, message: "设备编号不能超过50个字符", trigger: "blur" }
        ],
        name: [
          { required: true, message: "请输入设备名称", trigger: "blur" },
          { max: 100, message: "设备名称不能超过100个字符", trigger: "blur" }
        ],
        communityId: [
          { required: true, message: "请选择所属小区", trigger: "change" }
        ],
        location: [
          { required: true, message: "请输入安装位置", trigger: "blur" },
          { max: 200, message: "安装位置不能超过200个字符", trigger: "blur" }
        ],
        monitorType: [
          { required: true, message: "请选择监测类型", trigger: "change" }
        ],
        ipAddress: [
          { required: true, message: "请输入IP地址", trigger: "blur" },
          { pattern: /^(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])$/, message: "请输入正确的IP地址", trigger: "blur" }
        ],
        port: [
          { required: true, message: "请输入端口号", trigger: "blur" },
          { type: "number", min: 1, max: 65535, message: "端口号必须在1-65535之间", trigger: "blur" }
        ],
        // 新增RFID相关字段验证规则
        rfidIp: [
          { required: true, message: "请输入RFID读卡器IP地址", trigger: "blur" },
          { pattern: /^(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])$/, message: "请输入正确的IP地址", trigger: "blur" }
        ],
        rfidPort: [
          { required: true, message: "请输入RFID读卡器端口", trigger: "blur" },
          { type: "number", min: 1, max: 65535, message: "端口号必须在1-65535之间", trigger: "blur" }
        ],
        rfidDistance: [
          { required: true, message: "请设置RFID识别距离", trigger: "change" }
        ]
      }
    };
  },
  methods: {
    ...mapActions("monitoring", ["saveDevice"]),

    async handleSubmit() {
      this.$refs.form.validate(async valid => {
        if (valid) {
          showLoading(this.formData.id ? "更新中" : "保存中");
          try {
            await this.saveDevice(this.formData);
            showMessage(this.formData.id ? "更新成功" : "保存成功", "success");
            this.$emit("success");
            this.visible = false;
          } catch (error) {
            showMessage(error.message || (this.formData.id ? "更新失败" : "保存失败"), "error");
          }
        }
      });
    }
  }
};
</script>