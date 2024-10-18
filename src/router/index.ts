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
    path: '/week',
    name: 'week',
    component: () => import('@/components/weekViewPage.vue')
  },
  {
    path: '/course',
    name: 'course',
    component: () => import('@/components/coursePage.vue')
  },
  {
    path: '/course/:courseId',
    name: 'courseDetail',
    component: () => import('@/components/courseDetailPage.vue')
  },
  {
    path: '/course/chapter/:courseId',
    name: 'courseChapter',
    component: () => import('@/components/courseChapterPage.vue')
  },
  {
    path: '/course/knowledgegraph/:courseId',
    name: 'courseKnowledgeGraph',
    component: () => import('@/components/courseKnowledgeGraphPage.vue')
  },
  {
    path: '/homework',
    name: 'homework',
    component: () => import('@/components/homeworkPage.vue')
  },
  {
    path: '/introduce',
    name: 'introduce',
    component: () => import('@/components/introducePage.vue')
  },
 
  {
    path: '/resourse',
    name: 'resourse',
    component: () => import('@/components/classResoursePage.vue')
  },
  {
    path: '/exam',
    name: 'exam',
    component: () => import('@/components/examPage.vue')
  },
  {
    path: '/center',
    name: 'center',
    component: () => import('@/components/personPage.vue')
  },
  {
    path: '/Outline',
    name: 'Outline',
    component: () => import('@/components/studyOutlinePage.vue')
  },
  {
    path: '/calendar',
    name: 'calendar',
    component: () => import('@/components/calendarPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
