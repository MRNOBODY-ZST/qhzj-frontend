<template>
  <ul
    role="list"
    class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:gap-x-8"
  >
    <li v-for="file in files" :key="file.objectName" class="relative">
      <div
        @click="navigateToFileDetail(file.id)"
        class="cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-2 group aspect-h-7 aspect-w-10 block w-full overflow-hidden rounded-lg bg-gray-100 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-100"
      >
        <!-- <img :src="file.source" alt="" class="pointer-events-none object-cover group-hover:opacity-75" /> -->
        <a class="flex items-center justify-center h-full" @click="navigateToFileDetail(file.id)">
          <MaterialIcon :fileName="file.objectName" class="w-1/3 h-1/3" />
        </a>
        <button
          type="button"
          class="absolute inset-0 focus:outline-none"
          @click="navigateToFileDetail(file.id)"
        >
          <span class="sr-only">查看详情 {{ file.objectName }}</span>
        </button>
      </div>
      <p
        class="pointer-events-none mt-2 block truncate text-sm font-medium text-gray-900"
        @click="navigateToFileDetail(file.id)"
      >
        {{ file.objectName }}
      </p>
      <p class="pointer-events-none block text-sm font-medium text-gray-500">
        {{ formatSize(file.size) }}
      </p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import MaterialIcon from './MaterialIcon.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

export interface File {
  id: string
  userId: string
  parentId: string
  objectName: string
  etag: string
  size: number
  contentType: string
  isFolder: boolean
  createTime: string
  updateTime: string
  status: number
}

interface Props {
  files: File[]
}

const formatSize = (size: number) => {
  if (size < 1024) return size + ' B'
  if (size < 1024 * 1024) return (size / 1024).toFixed(2) + ' KB'
  if (size < 1024 * 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + ' MB'
  return (size / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
}

const props = defineProps<Props>()

const navigateToFileDetail = (fileId: string) => {
  router.push(`/cloudStorage/${fileId}`)
}
</script>
