<template>
  <TemplatePage>
    <div className="mx-auto max-w-2xl text-center">
      <h3 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">章节目录</h3>
    </div>

    <TaskListComponent :buttons="buttons" :projects="projects"> </TaskListComponent>
  </TemplatePage>
</template>

<script setup lang="ts">
import TemplatePage from '@/components/templatePage.vue'
import TaskListComponent from '@/components/taskListComponent.vue'

type Status = '完成' | '未完成' | '暂缓'

interface Project {
  id: number
  name: string
  href: string
  status: Status
  createdBy: string
  dueDate: string
  dueDateTime: string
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

const projects: Project[] = [
  {
    id: 1,
    name: 'C++程序设计概述',
    href: '#',
    status: '完成',
    createdBy: '徐艳丽',
    dueDate: 'March 17, 2023',
    dueDateTime: '2023-03-17T00:00Z'
  },
  {
    id: 2,
    name: 'C++的基础知识',
    href: '#',
    status: '未完成',
    createdBy: '徐艳丽',
    dueDate: 'May 5, 2023',
    dueDateTime: '2023-05-05T00:00Z'
  },
  {
    id: 3,
    name: '顺序结构程序设计',
    href: '#',
    status: '未完成',
    createdBy: '徐艳丽',
    dueDate: 'May 25, 2023',
    dueDateTime: '2023-05-25T00:00Z'
  },
  {
    id: 4,
    name: '选择结构程序设计',
    href: '#',
    status: '未完成',
    createdBy: '徐艳丽',
    dueDate: 'June 7, 2023',
    dueDateTime: '2023-06-07T00:00Z'
  },
  {
    id: 5,
    name: '循环结构程序设计',
    href: '#',
    status: '未完成',
    createdBy: '徐艳丽',
    dueDate: 'June 10, 2023',
    dueDateTime: '2023-06-10T00:00Z'
  },
  {
    id: 6,
    name: '数组',
    href: '#',
    status: '未完成',
    createdBy: '徐艳丽',
    dueDate: 'June 10, 2023',
    dueDateTime: '2023-06-10T00:00Z'
  },
  {
    id: 7,
    name: '函数',
    href: '#',
    status: '暂缓',
    createdBy: '徐艳丽',
    dueDate: 'June 10, 2023',
    dueDateTime: '2023-06-10T00:00Z'
  }
]
</script>
