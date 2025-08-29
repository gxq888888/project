<template>
  <div class="vehicle-form-container">
    <el-card>
      <el-form ref="vehicleForm" :model="vehicleForm" :rules="vehicleRules" label-width="120px">
        <el-form-item label="车牌号" prop="plateNumber">
          <el-input v-model="vehicleForm.plateNumber" placeholder="请输入车牌号"></el-input>
        </el-form-item>
        <el-form-item label="车辆品牌" prop="brand">
          <el-input v-model="vehicleForm.brand" placeholder="请输入车辆品牌"></el-input>
        </el-form-item>
        <el-form-item label="车辆型号" prop="model">
          <el-input v-model="vehicleForm.model" placeholder="请输入车辆型号"></el-input>
        </el-form-item>
        <el-form-item label="车主信息" prop="ownerId">
          <el-select v-model="vehicleForm.ownerId" placeholder="请选择车主">
            <el-option v-for="user in userList" :key="user.id" :label="user.name + '(' + user.buildingInfo + ')'" :value="user.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="车辆状态" prop="status">
          <el-select v-model="vehicleForm.status" placeholder="请选择车辆状态">
            <el-option label="正常" value="normal"></el-option>
            <el-option label="禁用" value="disabled"></el-option>
            <el-option label="年检过期" value="expired"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="年检到期日" prop="inspectionExpiry">
          <el-date-picker v-model="vehicleForm.inspectionExpiry" type="date" placeholder="选择年检到期日期"></el-date-picker>
        </el-form-item>
        
        <!-- 电池信息 -->
        <el-divider content-position="left">电池信息</el-divider>
        <el-form-item label="电池编号" prop="batteryNo">
          <el-input v-model="vehicleForm.batteryNo" placeholder="请输入电池编号"></el-input>
        </el-form-item>
        <el-form-item label="电池型号" prop="batteryModel">
          <el-input v-model="vehicleForm.batteryModel" placeholder="请输入电池型号"></el-input>
        </el-form-item>
        <el-form-item label="电池厂家" prop="batteryManufacturer">
          <el-input v-model="vehicleForm.batteryManufacturer" placeholder="请输入电池厂家"></el-input>
        </el-form-item>
        <el-form-item label="生产批次" prop="productionBatch">
          <el-input v-model="vehicleForm.productionBatch" placeholder="请输入生产批次"></el-input>
        </el-form-item>
        <el-form-item label="过保日期" prop="batteryExpiry">
          <el-date-picker v-model="vehicleForm.batteryExpiry" type="date" placeholder="选择电池过保日期"></el-date-picker>
        </el-form-item>
        
        <!-- RFID标签绑定 -->
        <el-divider content-position="left">RFID标签绑定</el-divider>
        <el-form-item label="已绑定标签">
          <el-tag 
            v-for="(tag, index) in vehicleForm.rfidTags" 
            :key="index" 
            closable 
            @close="handleRemoveTag(index)"
            style="margin-right: 5px; margin-bottom: 5px"
          >
            {{ tag.tagId }} <span style="color: #999; font-size: 12px">({{ tag.tagType === 'vehicle' ? '车身' : '电池' }})</span>
          </el-tag>
          <el-button type="text" @click="showTagDialog = true">+ 添加标签</el-button>
        </el-form-item>
        
        <el-form-item label="备注信息" prop="remark">
          <el-input v-model="vehicleForm.remark" type="textarea" rows="3" placeholder="请输入备注信息"></el-input>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">保存</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    
    <!-- 添加标签弹窗 -->
    <el-dialog title="绑定RFID标签" :visible.sync="showTagDialog" width="500px">
      <el-form ref="tagForm" :model="tagForm" :rules="tagRules" label-width="100px">
        <el-form-item label="标签ID" prop="tagId">
          <el-input v-model="tagForm.tagId" placeholder="请输入RFID标签ID"></el-input>
        </el-form-item>
        <el-form-item label="标签类型" prop="tagType">
          <el-select v-model="tagForm.tagType" placeholder="请选择标签类型">
            <el-option label="车身标签" value="vehicle"></el-option>
            <el-option label="电池标签" value="battery"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="激活时间" prop="activeTime">
          <el-date-picker v-model="tagForm.activeTime" type="datetime" placeholder="选择激活时间"></el-date-picker>
        </el-form-item>
        <el-form-item label="过期时间" prop="expireTime">
          <el-date-picker v-model="tagForm.expireTime" type="datetime" placeholder="选择过期时间"></el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="showTagDialog = false">取消</el-button>
        <el-button type="primary" @click="handleAddTag">确定绑定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getUserList } from '@/api/user'
import { saveVehicle, getVehicleDetail } from '@/api/vehicle'

export default {
  name: 'VehicleForm',
  props: {
    vehicleId: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      vehicleForm: {
        id: '',
        plateNumber: '',
        brand: '',
        model: '',
        ownerId: '',
        status: 'normal',
        inspectionExpiry: '',
        batteryNo: '',
        batteryModel: '',
        batteryManufacturer: '',
        productionBatch: '',
        batteryExpiry: '',
        rfidTags: [],
        remark: ''
      },
      userList: [],
      showTagDialog: false,
      tagForm: {
        tagId: '',
        tagType: 'vehicle',
        activeTime: new Date(),
        expireTime: ''
      },
      vehicleRules: {
        plateNumber: [{ required: true, message: '请输入车牌号', trigger: 'blur' }],
        brand: [{ required: true, message: '请输入车辆品牌', trigger: 'blur' }],
        model: [{ required: true, message: '请输入车辆型号', trigger: 'blur' }],
        ownerId: [{ required: true, message: '请选择车主', trigger: 'change' }],
        status: [{ required: true, message: '请选择车辆状态', trigger: 'change' }],
        inspectionExpiry: [{ required: true, message: '请选择年检到期日', trigger: 'change' }],
        batteryNo: [{ required: true, message: '请输入电池编号', trigger: 'blur' }],
        batteryExpiry: [{ required: true, message: '请选择电池过保日期', trigger: 'change' }]
      },
      tagRules: {
        tagId: [{ required: true, message: '请输入标签ID', trigger: 'blur' }],
        tagType: [{ required: true, message: '请选择标签类型', trigger: 'change' }],
        activeTime: [{ required: true, message: '请选择激活时间', trigger: 'change' }],
        expireTime: [{ required: true, message: '请选择过期时间', trigger: 'change' }]
      }
    }
  },
  created() {
    this.loadUserList()
    if (this.vehicleId) {
      this.loadVehicleDetail()
    }
  },
  methods: {
    loadUserList() {
      getUserList({ page: 1, size: 1000 }).then(res => {
        this.userList = res.data.records
      }).catch(err => {
        this.$message.error('加载用户列表失败：' + err.message)
      })
    },
    loadVehicleDetail() {
      getVehicleDetail(this.vehicleId).then(res => {
        this.vehicleForm = res.data
        // 格式化日期
        if (this.vehicleForm.inspectionExpiry) {
          this.vehicleForm.inspectionExpiry = new Date(this.vehicleForm.inspectionExpiry)
        }
        if (this.vehicleForm.batteryExpiry) {
          this.vehicleForm.batteryExpiry = new Date(this.vehicleForm.batteryExpiry)
        }
        // 初始化标签列表
        if (!this.vehicleForm.rfidTags) {
          this.vehicleForm.rfidTags = []
        }
      }).catch(err => {
        this.$message.error('加载车辆详情失败：' + err.message)
      })
    },
    handleRemoveTag(index) {
      this.vehicleForm.rfidTags.splice(index, 1)
    },
    handleAddTag() {
      this.$refs.tagForm.validate(valid => {
        if (valid) {
          // 检查标签是否已存在
          const exists = this.vehicleForm.rfidTags.some(tag => tag.tagId === this.tagForm.tagId)
          if (exists) {
            this.$message.warning('该标签已绑定，请勿重复添加')
            return
          }
          
          this.vehicleForm.rfidTags.push({ ...this.tagForm })
          this.showTagDialog = false
          this.tagForm = {
            tagId: '',
            tagType: 'vehicle',
            activeTime: new Date(),
            expireTime: ''
          }
          this.$refs.tagForm.resetFields()
        }
      })
    },
    handleSubmit() {
      this.$refs.vehicleForm.validate(valid => {
        if (valid) {
          // 检查是否至少绑定了一个标签
          if (this.vehicleForm.rfidTags.length === 0) {
            this.$message.warning('请至少绑定一个RFID标签')
            return
          }
          
          saveVehicle(this.vehicleForm).then(res => {
            this.$message.success(this.vehicleId ? '车辆信息更新成功' : '车辆信息添加成功')
            this.$router.push('/vehicle/manage')
          }).catch(err => {
            this.$message.error('保存失败：' + err.message)
          })
        }
      })
    },
    handleCancel() {
      this.$router.go(-1)
    }
  }
}
</script>

<style scoped>
</style>
