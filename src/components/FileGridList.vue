<template>
  <ul
    role="list"
    class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:gap-x-8"
  >
    <li v-for="file in files" :key="file.title" class="relative">
      <div
        class="group aspect-h-7 aspect-w-10 block w-full overflow-hidden rounded-lg bg-gray-100 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-100"
      >
        <!-- <img :src="file.source" alt="" class="pointer-events-none object-cover group-hover:opacity-75" /> -->
        <div class="flex items-center justify-center h-full">
            <MaterialIcon :fileName="file.title" class="w-1/3 h-1/3"/>
        </div>
        <button type="button" class="absolute inset-0 focus:outline-none">
          <span class="sr-only">查看详情 {{ file.title }}</span>
        </button>
      </div>
      <p class="pointer-events-none mt-2 block truncate text-sm font-medium text-gray-900">
        {{ file.title }}
      </p>
      <p class="pointer-events-none block text-sm font-medium text-gray-500">{{ file.size }}</p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import MaterialIcon from './MaterialIcon.vue'
const files = [
  {
    title: 'TenplatePage.vue',
    size: '3.9 MB',
  },
  {
    title: 'test.cpp',
    size: '3.9 MB',
  },
  {
    title: 'test.hpp',
    size: '3.9 MB',
  },
  {
    title: 'test.tex',
    size: '3.9 MB',
  },
  {
    title: 'test.svg',
    size: '3.9 MB',
  },
  {
    title: 'LISENSE.md',
    size: '3.9 MB',
  },
  {
    title: 'test.c',
    size: '3.9 MB',
  },
  {
    title: 'test.ipynb',
    size: '3.9 MB',
  },
  {
    title: 'test.py',
    size: '3.9 MB',
  }
]
</script>
