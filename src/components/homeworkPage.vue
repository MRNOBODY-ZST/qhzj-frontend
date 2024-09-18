<template>
<TemplatePage>
<TaskListComponent :projects="projects" :buttons="buttons"></TaskListComponent>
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
    name: '作业1',
    href: '#',
    status: '完成',
    createdBy: '徐艳丽',
    dueDate: '2023年3月5日',
    dueDateTime: '2023-03-05T00:00Z'
  },{
    id: 1,
    name: '物理实验报告',
    href: '#',
    status: '未完成',
    createdBy: '汪渺渺',
    dueDate: '2023年9月17日',
    dueDateTime: '2023-09-17T00:00Z'
  }
]
</script>