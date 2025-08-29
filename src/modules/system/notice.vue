<template>
  <div class="alarm-page">
    <div class="queryInfo">
      <el-row :gutter="20">
        <el-col :sm="8" :md="6">
          <el-select
            v-model="queryInfo.params.alarmType"
            size="small"
            clearable
            placeholder="告警类型"
          >
            <el-option label="电动车进楼" value="1" />
            <el-option label="电池入户" value="2" />
            <el-option label="设备异常" value="3" />
          </el-select>
        </el-col>
        <el-col :sm="8" :md="6">
          <el-select
            v-model="queryInfo.params.handleStatus"
            size="small"
            clearable
            placeholder="处理状态"
          >
            <el-option label="未处理" value="0" />
            <el-option label="处理中" value="1" />
            <el-option label="已处理" value="2" />
          </el-select>
        </el-col>
        <el-col :sm="8" :md="6">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            size="small"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-col>
        <el-col :sm="8" :md="6">
          <el-button
            type="primary"
            size="small"
            @click="search()"
            >搜索</el-button
          >
          <el-button size="small" @click="reset()">重置</el-button>
        </el-col>
      </el-row>
    </div>
    
    <div class="main_list">
      <div class="button_group">
        <el-button
          type="primary"
          icon="el-icon-download"
          size="small"
          @click="exportData()"
          >导出数据</el-button
        >
      </div>
      
      <el-table
        border
        size="small"
        :data="alarmList"
      >
        <el-table-column prop="alarmCode" label="告警编号" />
        <el-table-column label="告警类型">
          <template v-slot="{ row }">
            <el-tag v-if="row.alarmType === 1" type="danger">电动车进楼</el-tag>
            <el-tag v-if="row.alarmType === 2" type="warning">电池入户</el-tag>
            <el-tag v-if="row.alarmType === 3" type="info">设备异常</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="deviceName" label="关联设备" />
        <el-table-column prop="areaName" label="发生区域" />
        <el-table-column prop="location" label="发生位置" />
        <el-table-column label="发生时间" show-overflow-tooltip>
          <template v-slot="{ row }">
            {{ row.createTime | dateFormat }}
          </template>
        </el-table-column>
        <el-table-column label="处理状态">
          <template v-slot="{ row }">
            <el-tag v-if="row.handleStatus === 0" type="danger">未处理</el-tag>
            <el-tag v-if="row.handleStatus === 1" type="warning">处理中</el-tag>
            <el-tag v-if="row.handleStatus === 2" type="success">已处理</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template v-slot="{ row }">
            <el-button
              type="text"
              size="mini"
              @click="handleAlarm(row)"
              >处理</el-button
            >
            <el-button
              type="text"
              size="mini"
              @click="viewAlarmDetail(row)"
              >详情</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <el-pagination
        hide-on-single-page
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="queryInfo.offset"
        :page-sizes="[15, 20, 30]"
        :page-size="queryInfo.limit"
        layout="sizes, prev, pager, next,total"
        :total="total"
      />
    </div>
    <!-- 新增修改 -->
    <el-dialog
      width="50%"
      :title="dialog.title"
      :visible.sync="dialog.show"
      :before-close="dialogClose"
      :close-on-click-modal="false"
    >
      <el-form
        :model="addFormData"
        :rules="formRules"
        ref="addFormData"
        label-width="80px"
      >
        <el-form-item label="标题" prop="title">
          <el-input v-model.trim="addFormData.title" maxlength="50" />
        </el-form-item>
        <el-form-item label="公告内容" prop="content">
          <el-input type="textarea" rows="4" v-model.trim="addFormData.content" />
        </el-form-item>
        <el-form-item label="公告类型" prop="type">
          <el-select
            v-model="addFormData.type"
            size="small"
            clearable
            placeholder="请选择类型"
          >
            <el-option label="PC" value="1" />
            <el-option label="小程序" value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="是否发布" prop="type">
          <el-select
            v-model="addFormData.state"
            size="small"
            clearable
            placeholder="请选择类型"
          >
            <el-option label="草稿" :value="false" />
            <el-option label="发布" :value="true" />
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogClose">取 消</el-button>
        <el-button type="primary" @click="severDialog">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import { showLoading, confirm, showError } from "@/utils";
export default {
  components: {},
  data() {
    return {
      total: 0,
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now();
        },
      },
      dialog: {
        title: "新增",
        show: false,
      },
      queryInfo: {
        params: {},
        limit: 15,
        offset: 1,
        sort: { prop: "createdAt", order: "desc" },
      },
      tableData: [],
      check: [],
      addFormData: {},
      formRules: {
        title: [{ required: true, message: "请输入标题", trigger: "blur" }],
        content: [
          { required: true, message: "请输入公告内容", trigger: "blur" },
        ],
        type: [{ required: true, message: "请选择公告类型", trigger: "blur" }],
        state: [{ required: true, message: "请选择公告状态", trigger: "blur" }],
      },
      rolesData: [],
    };
  },
  computed: {
    ...mapState("theme", ["PC"]),
  },
  mounted() {
    this.seach_query();
  },

  methods: {
    ...mapActions("system", [
      "noticeList",
      "noticeDelete",
      "addNotice",
      "rolesList",
      "resetPassword",
      "userState",
    ]),
    // 搜索
    async seach_query() {
      showLoading("加载中");
      let res = await this.noticeList({
        ...this.queryInfo,
      });
      this.tableData = res.data;
      this.total = res.count;
    },
    // 新增修改
    async groupAdd(row) {
      if (row) {
        this.addFormData = { ...row };
        this.dialog.title = "修改";
      } else {
        this.dialog.title = "新增";
        this.addFormData = {
          state: false,
        };
      }
      this.dialog.show = true;
      this.$forceUpdate();
    },
    // 删除
    remove(id) {
      confirm("确认删除", "提示", {
        ok: async () => {
          showLoading("正在删除");
          await this.noticeDelete({ id: [id] });
          this.seach_query();
        },
      });
    },
    // 保存
    severDialog() {
      this.$refs["addFormData"].validate(async (valid) => {
        if (!valid) return false;
        showLoading(true);
        await this.addNotice(this.addFormData);
        this.dialogClose();
      });
    },
    async release(row){
      showLoading(true);
      await this.addNotice({
        id:row.id,
        state:true,
        type:row.type,
      });
      this.seach_query()
    },
    reset_query() {
      this.queryInfo = {
        params: {},
        limit: 15,
        offset: 1,
        sort: { prop: "createdAt", order: "desc" },
      };
    },
    dialogClose() {
      this.dialog.show = false;
      this.addFormData = {};
      this.$refs["addFormData"].resetFields();
      this.seach_query();
    },
    handleSizeChange(v) {
      this.queryInfo.limit = v || this.queryInfo.limit;
      this.queryInfo.offset = 1;
      this.seach_query();
    },
    handleCurrentChange(v) {
      this.queryInfo.offset = v;
      this.seach_query();
    },
  },
};
</script>
