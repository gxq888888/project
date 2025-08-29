<template>
  <div class="device-page">
    <!-- 搜索 -->
    <div class="queryInfo">
      <el-row :gutter="20">
        <el-col :sm="8" :md="6">
          <el-input
            v-model.trim="queryInfo.params.name"
            clearable
            size="small"
            placeholder="请输入设备名称"
          ></el-input>
        </el-col>
        <el-col :sm="8" :md="6">
          <el-input
            v-model.trim="queryInfo.params.deviceCode"
            clearable
            size="small"
            placeholder="请输入设备编号"
          />
        </el-col>
        <el-col :sm="8" :md="6">
          <el-select
            v-model="queryInfo.params.status"
            size="small"
            clearable
            placeholder="设备状态"
          >
            <el-option label="在线" value="1" />
            <el-option label="离线" value="0" />
            <el-option label="维护中" value="2" />
          </el-select>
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
      <!-- 按钮组 -->
      <div class="button_group">
        <el-button
          type="primary"
          icon="el-icon-plus"
          size="small"
          @click="addDevice()"
          >新增设备</el-button
        >
        <el-button
          type="warning"
          size="small"
          @click="batchOperate('maintain')"
          >批量维护</el-button
        >
      </div>
      
      <el-table
        border
        size="small"
        :data="deviceList"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column prop="deviceCode" label="设备编号" />
        <el-table-column prop="name" label="设备名称" />
        <el-table-column prop="type" label="设备类型" />
        <el-table-column prop="areaName" label="所属区域" />
        <el-table-column prop="location" label="安装位置" />
        <el-table-column label="状态" align="center">
          <template v-slot="{ row }">
            <el-tag v-if="row.status === 1" type="success">在线</el-tag>
            <el-tag v-if="row.status === 0" type="danger">离线</el-tag>
            <el-tag v-if="row.status === 2" type="warning">维护中</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="installTime" label="安装时间" />
        <el-table-column label="操作" align="center">
          <template v-slot="{ row }">
            <el-button
              type="text"
              size="mini"
              @click="editDevice(row)"
              >编辑</el-button
            >
            <el-button
              type="text"
              size="mini"
              @click="viewDeviceData(row)"
              >监测数据</el-button
            >
            <el-button
              type="text"
              size="mini"
              @click="deleteDevice(row.id)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </div>
    <el-dialog>
      :title="dialogData.title"
      :visible.sync="dialogVisible"
      :close-on-click-modal="false"
      width="40%"
      :before-close="handleClose"
    >
      <el-form
        :model="menuForm"
        status-icon
        :rules="menuRole"
        ref="menuForm"
        label-width="100px"
      >
        <el-form-item label="上级菜单">
          <el-select
            v-model="menuForm.parentId"
            :disabled="dialogData.parent"
            clearable
            ref="el-tree-select"
            placeholder="请选择"
          >
            <el-option label="主目录" :value="1" />
            <el-option
              :value="menuForm.parentId"
              :label="menuForm.parent_name"
              class="el-tree-select-option"
            >
              <el-tree
                class="el-tree-select-dropdown"
                ref="el-select-tree"
                :data="menuTree"
                show-checkbox
                node-key="id"
                check-strictly
                :check-on-click-node="false"
                :default-expanded-keys="[menuForm.parentId]"
                :props="defaultProps"
                @check="_check"
              ></el-tree>
              <!-- @check="_check" -->
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="菜单类型" prop="menuType">
          <el-radio-group v-model="menuForm.menuType">
            <el-radio label="M">目录</el-radio>
            <el-radio label="C">页面</el-radio>
            <el-radio label="B">按钮</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="菜单名称" prop="title">
          <el-input v-model.trim="menuForm.title" />
        </el-form-item>
        <el-form-item label="菜单路径" prop="path">
          <el-input v-model="menuForm.path" />
        </el-form-item>
        <el-form-item label="权限标识" prop="authority">
          <el-input v-model.trim="menuForm.authority" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input
            v-model.trim="menuForm.orderNum"
            type="number"
            @keydown.native="inputNamber"
          />
        </el-form-item>
        <el-form-item label="图标" prop="icon">
          <el-select v-model="menuForm.icon" filterable clearable>
            <el-option
              v-for="(icon, index) in icons"
              :key="index"
              :label="icon"
              :value="icon"
            >
              <span style="float: left">{{ icon }}</span>
              <span style="font-size: 20px; float: right">
                <svg-icon
                  class="el-icon"
                  :icon="icon.indexOf('svg-icon') != -1 ? icon.slice(9) : icon"
                />
              </span>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio v-model="menuForm.isShow" :label="true">显示</el-radio>
          <el-radio v-model="menuForm.isShow" :label="false">影藏</el-radio>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" @click="menuForm_serve">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import { showLoading, confirm, showMessage } from "@/utils";
import icons from "./icon";
import { assembleTree, deepCopy } from "../../utils/BaseUtil";
export default {
  name: "menuManage",
  data() {
    return {
      isFold: false,
      menuTable: true,
      menuData: [],
      tableData: [],
      menuTree: null,
      queryInfo: {
        params: {},
      },
      dialogVisible: false,
      dialogData: {
        title: "新增",
        parent: false,
      },
      menuForm: {},
      menuRole: {
        menuType: [
          { required: true, message: "请选择菜单类型", trigger: "change" },
        ],
        title: [{ required: true, message: "请输入菜单名称", trigger: "blur" }],
        path: [{ required: true, message: "请输入菜单路径", trigger: "blur" }],
      },
      defaultProps: {
        children: "children",
        label: "title",
      },
    };
  },
  computed: {
    icons() {
      return icons;
    },
  },
  watch: {
    isFold() {
      this.menuTable = false;
      this.$nextTick(() => {
        this.menuTable = true;
      });
    },
    "menuForm.parentId"(v) {
      this._reset(v);
    },
  },
  mounted() {
    this.seach_query();
  },

  methods: {
    ...mapActions("system", [
      "getList",
      "preservation",
      "menusRome",
      "menusState",
    ]),
    async seach_query() {
      showLoading(true);
      let { data } = await this.getList({ ...this.queryInfo });
      this.menuData = deepCopy(data);
      this.menuTree = assembleTree(deepCopy(data));
      this.tableData = assembleTree(data, false);
    },
    async modify(row) {
      this.menuForm = { ...row };
      this.dialogData.parent = false;
      this.dialogVisible = true;
      this.dialogData.title = "修改";
      if (row.parentId == 1) {
        this.$set(this.menuForm, "parent_name", "主目录");
      } else {
        let parent = this.menuData.filter((item) => item.id === row.parentId);
        this.$set(this.menuForm, "parent_name", parent[0].title);
      }
    },
    // 启用菜单
    async changeEna(row) {
      await this.menusState({ id: row.id });
      this.seach_query();
    },
    async showDialogAdd(row) {
      this.$set(this.menuForm, "parentId", 1);
      this.$set(this.menuForm, "parent_name", "主目录");
      this.$set(this.menuForm, "menuType", "M");
      this.dialogData.parent = false;
      if (row) {
        this.$set(this.menuForm, "parentId", row.id);
        this.$set(this.menuForm, "parent_name", row.title);
        this.$set(this.menuForm, "menuType", row.menuType == "M" ? "C" : "B");
        this.dialogData.parent = true;
      }
      this.$set(this.menuForm, "isShow", true);
      this.dialogVisible = true;
    },
    // 保存菜单
    menuForm_serve() {
      this.$refs["menuForm"].validate(async (valid) => {
        if (!valid) {
          return false;
        }
        showLoading("正在保存");
        this.menuForm.children = [];
        await this.preservation({ ...this.menuForm });
        this.handleClose();
      });
    },
    getAllIds(row) {
      let ids = [];
      if (row.id) {
        // 如果当前行有id，则将其添加到ids数组中
        ids.push(row.id);
      }
      if (row.children && row.children.length > 0) {
        // 如果当前行有子元素，则递归检查每个子元素
        row.children.forEach((child) => {
          ids = [...ids, ...this.getAllIds(child)]; // 将子元素的所有id合并到ids数组中
        });
      }
      return ids;
    },
    romeMenu(row) {
      confirm("确定删除此目录及其子目录吗?", "警告", {
        ok: async () => {
          showLoading("正在删除");
          await this.menusRome({ id: this.getAllIds(row) });
          this.seach_query();
        },
      });
    },
    // 选择跟目录
    _reset(value) {
      this.$nextTick(() => {
        if (value) {
          this.$refs["el-select-tree"].setCheckedKeys([value]);
        } else {
          // 清空选中
          this.$refs["el-select-tree"].setCheckedKeys([]);
        }
      });
    },

    _check(row, data) {
      this.$set(this.menuForm, "parentId", row.id);
      this.$set(this.menuForm, "parent_name", row.title);
      this.$set(this.menuForm, "menuType", row.menuType);
      // 收起下拉列表
      this.$refs["el-tree-select"].blur();
    },

    handleClose() {
      this.menuForm = {};
      this.$refs["menuForm"].resetFields();
      this.$nextTick(() => {
        this.dialogVisible = false;
        this.seach_query();
      });
    },
    reset_query() {
      this.queryInfo = {
        params: {},
      };
    },
    // 只能输入数字
    inputNamber(e) {
      if (!/\d/.test(e.key) && e.key != "Backspace") {
        e.returnValue = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.green {
  color: #fff;
  display: inline-block;
  width: 100%;
  user-select: none;
  text-align: center;
  border-radius: 3px;
  background: #30b08f;
}
.icon {
  width: 1em;
  height: 1em;
  display: inline-block;
}
</style>
