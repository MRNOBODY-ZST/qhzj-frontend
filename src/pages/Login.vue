<template>
    <div class="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
      <div class="sm:mx-auto sm:w-full sm:max-w-sm">
        <img class="mx-auto h-35 w-auto" :src="smuLogo" alt="上海海事大学" />
        <h2 class="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
          统一认证页面
        </h2>
      </div>
  
      <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div>
            <label for="id" class="block text-sm font-medium leading-6 text-gray-900">学/工号</label>
            <div class="mt-2">
              <input
                v-model="id"
                id="id"
                name="id"
                type="text"
                autocomplete="on"
                required
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between">
              <label for="password" class="block text-sm font-medium leading-6 text-gray-900">密码</label>
              <div class="text-sm">
                <a href="#" class="font-semibold text-blue-600 hover:text-blue-500">忘记密码</a>
              </div>
            </div>
            <div class="mt-2">
              <input
                v-model="password"
                id="password"
                name="password"
                type="password"
                autocomplete="current-password"
                required
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
  
          <div>
            <button
              type="submit"
              :disabled="isLoading"
              class="flex w-full justify-center rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
            >
              {{ isLoading ? '登录中...' : '登录' }}
            </button>
          </div>
        </form>
  
        <p v-if="errorMessage" class="mt-2 text-sm text-red-600">{{ errorMessage }}</p>
  
        <p class="mt-10 text-center text-sm text-gray-500">
          还没有账号?
          {{ ' ' }}
          <a href="#" class="font-semibold leading-6 text-blue-600 hover:text-blue-500">请联系教务处老师或拨打教务处电话</a>
        </p>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import axios from 'axios'
  import { useUserStore } from '@/stores/userStore'
  import smuLogo from '@/assets/icons/smulogo.svg'
  
  const id = ref('')
  const password = ref('')
  const errorMessage = ref('')
  const isLoading = ref(false)
  const router = useRouter()
  const userStore = useUserStore()
  
  const handleSubmit = async () => {
    errorMessage.value = ''
    isLoading.value = true
  
    try {
      const response = await axios.post('http://localhost:8080/api/user/login', 
        {
          id: id.value,
          password: password.value
        },
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      )
  
      if (response.data.code === 200) {
        const token = response.data.data
        userStore.setToken(token)
        router.push('/home') // 登录成功后跳转到 /home
      } else {
        errorMessage.value = response.data.message || '登录失败，请重试。'
      }
    } catch (error) {
      console.error('登录错误:', error)
      errorMessage.value = '发生错误，请稍后重试。'
    } finally {
      isLoading.value = false
    }
  }
  </script>