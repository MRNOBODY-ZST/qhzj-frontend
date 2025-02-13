<template>
  <TemplatePage>
      <TaskList :projects="projects" :buttons="buttons"></TaskList>
  </TemplatePage>
</template>

<script setup lang="ts">
import TemplatePage from '@/components/Template.vue'
import TaskList from '@/components/TaskList.vue'
import { computed } from 'vue'

type Status = '完成' | '未完成' | '暂缓'

interface Project {
  id: number
  name: string
  href: string
  status: Status
  course: string     // 添加课程信息
  createdBy: string
  dueDate: string
  dueDateTime: string
  daysLeft?: number  // 添加剩余天数
}

interface Button {
  name: string
  href: string
}

const buttons: Button[] = [
  {
      name: '查看',
      href: '#'
  },
  {
      name: '提交',
      href: '#'
  }
]

// 计算剩余天数的函数
const calculateDaysLeft = (dueDateTime: string): number => {
  const due = new Date(dueDateTime)
  const now = new Date()
  const diffTime = due.getTime() - now.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

const projects: Project[] = [
  {
      id: 1,
      name: '期末测试',
      href: '#',
      status: '未完成',
      course: '高等数学',
      createdBy: '杨华',
      dueDate: '2025年3月15日',
      dueDateTime: '2025-3-15T23:59:00Z',
      daysLeft: 2
  },
  {
      id: 2,
      name: '第三章测试',
      href: '#',
      course: '物理实验',
      status: '未完成',
      createdBy: '王佳伟',
      dueDate: '2025年11月18日',
      dueDateTime: '2025-11-18T23:59:00Z',
      daysLeft: 5
  },
  {
      id: 3,
      name: '期中考试',
      href: '#',
      course: '程序设计基础',
      status: '暂缓',
      createdBy: '徐艳丽',
      dueDate: '2025年11月20日',
      dueDateTime: '2025-11-20T23:59:00Z',
      daysLeft: 7
  },
  {
      id: 4,
      name: '第二章测试',
      href: '#',
      course: '高等数学',
      status: '完成',
      createdBy: '杨华',
      dueDate: '2024年11月10日',
      dueDateTime: '2024-11-10T23:59:00Z',
      daysLeft: -3
  },
  {
      id: 4,
      name:'第一章测试',
      href: '#',
      course: '高等数学',
      status: '完成',
      createdBy: '杨华',
      dueDate: '2024年11月10日',
      dueDateTime: '2024-11-10T23:59:00Z',
      daysLeft: -3
  }
]

// 可以根据需要添加计算属性或方法
const sortedProjects = computed(() => {
  return [...projects].sort((a, b) => {
      // 未完成的放前面
      if (a.status === '未完成' && b.status !== '未完成') return -1
      if (a.status !== '未完成' && b.status === '未完成') return 1

      // 同状态按截止日期排序
      return new Date(a.dueDateTime).getTime() - new Date(b.dueDateTime).getTime()
  })
})
</script>