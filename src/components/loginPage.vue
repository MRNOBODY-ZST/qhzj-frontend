<template>
  <div class="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-sm">
      <img class="mx-auto h-35 w-auto" :src="smuLogo" alt="上海海事大学" />
      <h2 class="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
        统一认证页面
      </h2>
    </div>

    <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
      <form class="space-y-6" action="#" method="POST">
        <div>
          <label for="email" class="block text-sm font-medium leading-6 text-gray-900"
            >学/工号</label
          >
          <div class="mt-2">
            <input
              id="studentId"
              name="studentId"
              type="text"
              autocomplete="on"
              required="true"
              class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        <div>
          <div class="flex items-center justify-between">
            <label for="password" class="block text-sm font-medium leading-6 text-gray-900"
              >密码</label
            >
            <div class="text-sm">
              <a href="#" class="font-semibold text-blue-600 hover:text-blue-500">忘记密码?点我!</a>
            </div>
          </div>
          <div class="mt-2">
            <input
              id="password"
              name="password"
              type="password"
              autocomplete="current-password"
              required="true"
              class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            class="flex w-full justify-center rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            登录
          </button>
        </div>
      </form>

      <p class="mt-10 text-center text-sm text-gray-500">
        还没有账号?
        {{ ' ' }}
        <a href="#" class="font-semibold leading-6 text-blue-600 hover:text-blue-500"
          >请联系教务处老师或拨打教务处电话</a
        >
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import '@/assets/css/main.css'
import smuLogo from '@/assets/icons/smulogo.svg'
import piana from 'pinia'
import axios from 'axios'
</script>
