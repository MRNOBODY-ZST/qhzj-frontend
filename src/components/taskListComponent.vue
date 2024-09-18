<template>
  <ul role="list" class="divide-y divide-gray-100">
    <li
      v-for="project in projects"
      :key="project.id"
      class="flex items-center justify-between gap-x-6 py-5"
    >
      <div class="min-w-0">
        <div class="flex items-start gap-x-3">
          <p class="text-sm font-semibold leading-6 text-gray-900">{{ project.name }}</p>
          <p
            :class="[
              statuses[project.status],
              'mt-0.5 whitespace-nowrap rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset'
            ]"
          >
            {{ project.status }}
          </p>
        </div>
        <div class="mt-1 flex items-center gap-x-2 text-xs leading-5 text-gray-500">
          <p class="whitespace-nowrap">
            结束于 <time :datetime="project.dueDateTime">{{ project.dueDate }}</time>
          </p>
          <svg viewBox="0 0 2 2" class="h-0.5 w-0.5 fill-current">
            <circle cx="1" cy="1" r="1" />
          </svg>
          <p class="truncate">发布者 {{ project.createdBy }}</p>
        </div>
      </div>
      <div class="flex flex-none items-center gap-x-4">
        <a
          v-for="button in buttons"
          :href="project.href"
          class="hidden rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:block"
          >{{ button.name }}<span class="sr-only">, {{ button.name }}</span></a
        >
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ref } from 'vue'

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

interface Props {
  projects: Project[]
  buttons: Button[]
}

const props = defineProps<Props>()

const statuses = {
  完成: 'text-green-700 bg-green-50 ring-green-600/20',
  未完成: 'text-gray-600 bg-gray-50 ring-gray-500/10',
  暂缓: 'text-yellow-800 bg-yellow-50 ring-yellow-600/20'
}

</script>
