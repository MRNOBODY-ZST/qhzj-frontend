import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'index',
    component: () => import('@/components/indexPage.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/components/loginPage.vue')
  },
  {
    path: '/error',
    name: 'error',
    component: () => import('@/components/errorPage.vue')
  },
  {
    path: '/template',
    name: 'template',
    component: () => import('@/components/templatePage.vue')
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('@/components/homePage.vue')
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/components/dashBoardPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
