<template>
    <div class="bg-white">
      <main class="mx-auto px-4 pb-16">
        <div class="lg:grid lg:auto-rows-min lg:grid-cols-12 lg:gap-x-8">
          <div class="lg:col-span-5 lg:col-start-8">
            <div class="flex justify-between">
              <h1 class="text-xl font-medium text-gray-900">{{ file.objectName }}</h1>
              <p class="text-xl font-medium text-gray-900">{{ formatSize(file.size) }}</p>
            </div>
          </div>
          <div class="flex items-center justify-center h-full mt-8 lg:col-span-7 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0">
            <MaterialIcon :file-name="file.objectName" class="w-2/3 h-2/3"></MaterialIcon>
          </div>
  
          <div class="mt-8 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div class="mt-10">
                <h2 class="text-sm font-medium text-gray-900">文件信息</h2>
  
                <div class="prose prose-sm mt-4 text-gray-500">
                  <ul role="list">
                    <li>内容类型: {{ file.contentType }}</li>
                    <li>创建时间: {{ formatDate(file.createTime) }}</li>
                    <li>更新时间: {{ formatDate(file.updateTime) }}</li>
                    <li>状态: {{ file.status }}</li>
                  </ul>
                </div>
              </div>
  
              <div class="mt-8 border-t border-gray-200 pt-8">
                <h2 class="text-sm font-medium text-gray-900">附加信息</h2>
  
                <div class="prose prose-sm mt-4 text-gray-500">
                  <ul role="list">
                    <li>ETag: {{ file.etag }}</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div class="mt-8">
              <form>
                <button
                  type="submit"
                  class="mt-8 flex w-full items-center justify-center rounded-md border border-transparent bg-blue-600 px-8 py-3 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  下载
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  </template>

<script setup lang="ts">
import MaterialIcon from './MaterialIcon.vue'

const formatSize = (size : number) => {
  if (size < 1024) return size + ' B'
  if (size < 1024 * 1024) return (size / 1024).toFixed(2) + ' KB'
  if (size < 1024 * 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + ' MB'
  return (size / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
}

const formatDate = (date: string | null) => {
  if (!date) return ''
  return new Date(date).toLocaleString()
}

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
  file: File
}

const props = defineProps<Props>()
</script>