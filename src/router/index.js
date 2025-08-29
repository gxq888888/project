import Vue from 'vue'
import Router from 'vue-router'
import Layout from '@/layout'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      component: Layout,
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/views/Dashboard'),
          meta: { title: '数据大屏', icon: 'dashboard' }
        }
      ]
    },
    {
      path: '/rfid-system',
      component: Layout,
      name: 'RfidSystem',
      meta: { title: 'RFID系统', icon: 'el-icon-rfid' },
      children: [
        {
          path: 'device-management',
          name: 'DeviceManagement',
          component: () => import('@/views/RfidSystem/DeviceManagement'),
          meta: { title: '设备管理' }
        },
        {
          path: 'tag-management',
          name: 'TagManagement',
          component: () => import('@/views/RfidSystem/TagManagement'),
          meta: { title: '标签管理' }
        },
        {
          path: 'real-time-monitor',
          name: 'RealTimeMonitor',
          component: () => import('@/views/RfidSystem/RealTimeMonitor'),
          meta: { title: '实时监控' }
        },
        {
          path: 'device-detail/:id',
          name: 'DeviceDetail',
          component: () => import('@/views/RfidSystem/DeviceDetail'),
          meta: { title: '设备详情' },
          hidden: true
        }
      ]
    },
    {
      path: '/vehicle',
      component: Layout,
      name: 'Vehicle',
      meta: { title: '车辆管理', icon: 'el-icon-car' },
      children: [
        {
          path: 'list',
          name: 'VehicleList',
          component: () => import('@/views/Vehicle/List'),
          meta: { title: '车辆列表' }
        },
        {
          path: 'register',
          name: 'VehicleRegister',
          component: () => import('@/views/Vehicle/Register'),
          meta: { title: '车辆登记' }
        }
      ]
    },
    {
      path: '/alarm',
      component: Layout,
      name: 'Alarm',
      meta: { title: '报警管理', icon: 'el-icon-bell' },
      children: [
        {
          path: 'list',
          name: 'AlarmList',
          component: () => import('@/views/Alarm/List'),
          meta: { title: '报警列表' }
        },
        {
          path: 'history',
          name: 'AlarmHistory',
          component: () => import('@/views/Alarm/History'),
          meta: { title: '报警历史' }
        },
        {
          path: 'statistics',
          name: 'AlarmStatistics',
          component: () => import('@/views/Alarm/Statistics'),
          meta: { title: '报警统计' }
        }
      ]
    },
    {
      path: '/analysis',
      component: Layout,
      name: 'Analysis',
      meta: { title: '分析管理', icon: 'el-icon-chart' },
      children: [
        {
          path: 'vehicle-flow',
          name: 'VehicleFlow',
          component: () => import('@/views/Analysis/VehicleFlow'),
          meta: { title: '车辆流量分析' }
        },
        {
          path: 'alarm-analysis',
          name: 'AlarmAnalysis',
          component: () => import('@/views/Analysis/AlarmAnalysis'),
          meta: { title: '报警分析' }
        }
      ]
    }
    // 保留原有的其他路由配置...
  ]
})
// 异步路由（需要权限控制的路由）
export const asyncRoutes = [  // 这里使用了命名导出，是正确的
  {
    path: '/rfid-system',
    component: Layout,
    name: 'RfidSystem',
    meta: { title: 'RFID系统' },
    children: [
      {
        path: 'real-time-monitor',
        name: 'RealTimeMonitor',
        component: () => import('@/views/RfidSystem/RealTimeMonitor'),
        meta: { title: '实时监控' }
      }
    ]
  },
  // 其他需要权限的路由...
]