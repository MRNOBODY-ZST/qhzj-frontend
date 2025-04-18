import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'index',
    component: () => import('@/pages/Index.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/Login.vue')
  },
  {
    path: '/error',
    name: 'error',
    component: () => import('@/pages/Error.vue')
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('@/pages/Home.vue')
  },
  {
    path: '/course',
    name: 'course',
    component: () => import('@/pages/Course.vue')
  },
  {
    path: '/course/:courseId',
    name: 'courseDetail',
    component: () => import('@/pages/courseDetailPage.vue')
  },
  {
    path: '/course/knowledgegraph/:courseId',
    name: 'courseKnowledgeGraph',
    component: () => import('@/pages/courseKnowledgeGraphPage.vue')
  },
  {
    path: '/course/knowledgegraph/learningcenter/:courseId/:knowledgeGraphNodeId',
    name: 'learningCenter',
    component: () => import('@/pages/KnowledgeGraphLearningCenter.vue')
  },
  {
    path: '/homework',
    name: 'homework',
    component: () => import('@/pages/Homework.vue')
  },
  {
    path: '/exam',
    name: 'exam',
    component: () => import('@/pages/Exam.vue')
  },
  {
    path: '/exam/examDetail',
    name: 'examDetail',
    component: () => import('@/pages/examDetailPage.vue')
  },
  {
    path: '/cloudstorage',
    name: 'cloudstorage',
    component: () => import('@/pages/CloudStorage.vue')
  },
  {
    path: '/discussion',
    name: 'discussion',
    component: () => import('@/pages/discussionPage.vue')
  },
  {
    path: '/discussion/:discussionId',
    name: 'discussiondetail',
    component: () => import('@/pages/discussionDetailPage.vue')
  },
  {
    path: '/discussion/createDiscussion',
    name: 'createDiscussion',
    component: () => import('@/pages/discussionCreatePage.vue')
  },
  {
    path: '/robot',
    name: 'robotChat',
    component: () => import('@/pages/RobotChat.vue')
  },
  {
    path: '/cloudstorage/:fileId',
    name: 'cloudStorageFileDetail',
    component: () => import('@/pages/CloudStorageFileDetail.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/error',
  },
  {
    path: '/notification',
    name: 'notification',
    component: () => import('@/components/Notification.vue')
  },
  {
    path: '/purchase',
    name: 'purchase',
    component: () => import('@/pages/Purchase.vue')
  },
  {
    path: '/introduction',
    name: 'introduction',
    component: () => import('@/pages/Introduction.vue')
  },
  {
    path: '/groupdiscussion/:id',
    name: 'groupdiscussion',
    component: () => import('@/pages/GroupDiscussion.vue')
  },
  {
    path: '/createGroupDiscussion',
    name: 'createGroupDiscussion',
    component: () => import('@/pages/groupDiscussionCreatePage.vue')
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router
