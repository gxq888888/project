<template>
  <div class="monitoring-page">
    <div class="queryInfo">
      <el-row :gutter="20">
        <el-col :sm="8" :md="6">
          <el-select
            v-model="queryInfo.params.areaId"
            size="small"
            clearable
            placeholder="选择区域"
          >
            <el-option 
              v-for="area in areaList" 
              :key="area.id" 
              :label="area.name" 
              :value="area.id"
            />
          </el-select>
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
      <el-table
        border
        size="small"
        :data="deviceList"
      >
        <el-table-column prop="deviceCode" label="设备编号" />
        <el-table-column prop="name" label="设备名称" />
        <el-table-column prop="areaName" label="所属区域" />
        <el-table-column prop="location" label="安装位置" />
        <el-table-column label="状态" align="center">
          <template v-slot="{ row }">
            <el-tag v-if="row.status === 1" type="success">在线</el-tag>
            <el-tag v-else type="danger">离线</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="最近监测" align="center">
          <template v-slot="{ row }">
            <span v-if="row.lastDetectTime">{{ row.lastDetectTime | dateFormat }}</span>
            <span v-else>无数据</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template v-slot="{ row }">
            <el-button
              type="text"
              size="mini"
              @click="viewDetail(row)"
              >查看详情</el-button
            >
            <el-button
              type="text"
              size="mini"
              @click="viewVideo(row)"
              >实时视频</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>