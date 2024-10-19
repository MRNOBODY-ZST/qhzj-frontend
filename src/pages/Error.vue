<template>
    <main class="grid min-h-full place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div class="text-center">
        <img class="mx-auto h-35 w-auto" :src="smuLogo" alt="上海海事大学" />
        <p class="text-base font-semibold text-blue-600">404</p>
        <h1 class="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">页面未找到</h1>
        <p class="mt-6 text-base leading-7 text-gray-600">
          对不起，您访问的页面资源不存在或已被删除。
        </p>
        <div class="mt-10 flex items-center justify-center gap-x-6">
          <button
            @click="goBack"
            class="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            返回上一页
          </button>
          <RouterLink
            :to="{ name: 'login' }"
            class="text-sm font-semibold text-gray-900"
            aria-hidden="true"
          >
            登录 <span>&rarr;</span>
          </RouterLink>
        </div>
      </div>
    </main>
  </template>
  
  <script setup lang="ts">
  import { useRouter } from 'vue-router'
  import smuLogo from '@/assets/icons/smulogo.svg'
  
  const router = useRouter()
  
  const goBack = () => {
    router.back()
  }
  </script>