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
    path: '/home',
    name: 'home',
    component: () => import('@/components/homePage.vue')
  },

  {
    path: '/course',
    name: 'course',
    component: () => import('@/components/coursePage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
