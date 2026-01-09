import { createRouter, createWebHistory } from 'vue-router'

import Main from '../layouts/Main.vue';
import V_Goods from '../layouts/V_Goods.vue'; // 確保路徑正確

// 1. 定義路由表
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component:Main//  () => import('../layouts/Main.vue')
  },
  {
    path: '/goods',
    name: 'goods',
    // 路由懶加載：只有用到時才載入組件，優化效能
    component:V_Goods// () => import('../layouts/V_Goods.vue')
  }
]


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes//: [],
})


export default router
