import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'index',
    component: () => import('@/App.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/components/loginPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
