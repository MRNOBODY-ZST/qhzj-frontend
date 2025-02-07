<template>
<<<<<<< HEAD
    <div class="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
      <div class="sm:mx-auto sm:w-full sm:max-w-sm">
        <img src="../assets/icons/smulogo.svg" alt="上海海事大学" class="mx-auto h-35 w-auto" />
        <h2 class="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
          密码找回页面
        </h2>
      </div>
  
      <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div>
            <label class="block text-sm font-medium leading-6 text-gray-900" for="id">手机号/注册邮箱</label>
            <div class="mt-2">
              <input
                id="id"
                v-model="id"
                autocomplete="on"
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                name="id"
                required
                type="text"
              />
            </div>
          </div>
  
          <div>
            <div class="flex items-center justify-between">
              <label class="block text-sm font-medium leading-6 text-gray-900" for="verificationCode">验证码</label>
              <div class="text-sm">
                <a class="font-semibold text-blue-600 hover:text-blue-500" href="#">获取验证码</a>
              </div>
            </div>
            <div class="mt-2">
              <input
                id="verificationCode"
                v-model="verificationCode"
                autocomplete="off"
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                name="verificationCode"
                required
                type="text"
              />
            </div>
          </div>
  
          <div>
            <label class="block text-sm font-medium leading-6 text-gray-900" for="newPassword">新密码</label>
            <div class="mt-2">
              <input
                id="newPassword"
                v-model="newPassword"
                autocomplete="new-password"
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                name="newPassword"
                required
                type="password"
              />
            </div>
          </div>
  
          <div>
            <label class="block text-sm font-medium leading-6 text-gray-900" for="confirmPassword">确认新密码</label>
            <div class="mt-2">
              <input
                id="confirmPassword"
                v-model="confirmPassword"
                autocomplete="new-password"
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                name="confirmPassword"
                required
                type="password"
              />
            </div>
          </div>
  
          <div>
            <button
              :disabled="isLoading"
              class="flex w-full justify-center rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
              type="submit"
            >
              {{ isLoading ? '处理中...' : '确定' }}
            </button>
          </div>
        </form>
  
        <p v-if="errorMessage" class="mt-2 text-sm text-red-600">{{ errorMessage }}</p>
      </div>
    </div>
  </template>
  
  <script lang="ts" setup>
  import { ref } from 'vue';
  
  const id = ref('');
  const verificationCode = ref('');
  const newPassword = ref('');
  const confirmPassword = ref('');
  const isLoading = ref(false);
  const errorMessage = ref('');
  
  const handleSubmit = () => {
    if (newPassword.value !== confirmPassword.value) {
      errorMessage.value = '新密码和确认密码不匹配';
      return;
    }
    isLoading.value = true;
    setTimeout(() => {
      alert(`密码已成功重置！`);
      isLoading.value = false;
    }, 1500);
  };
  </script>
=======
    <div
        class="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8"></div>
     <div class="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
                src="../assets/icons/smulogo.svg"
                alt="上海海事大学"
                class="mx-auto h-35 w-auto"
            />
            <h2
                class="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900"
            >
                密码找回页面
            </h2>
        </div>
        <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form class="space-y-6" @submit.prevent="handleSubmit">
                <div>
                    <label
                        class="block text-sm font-medium leading-6 text-gray-900"
                        for="id"
                        >手机号/注册邮箱</label
                    >
                    <div class="mt-2">
                        <input
                            id="id"
                            v-model="id"
                            autocomplete="on"
                            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                            name="id"
                            required
                            type="text"
                        />
                    </div>
                </div>
                <div>
                    <div class="flex items-center justify-between">
                        <label
                            class="block text-sm font-medium leading-6 text-gray-900"
                            for="password"
                            >验证码</label>
                            <div class="text-sm">
                            <a
                                class="font-semibold text-blue-600 hover:text-blue-500"
                                href="#"
                                >获取验证码</a
                            >
                        </div>
                    </div>
                    <div class="mt-2">
                        <input
                            id="password"
                            v-model="password"
                            autocomplete="current-password"
                            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                            name="password"
                            required
                            type="password"
                        />
                    </div>
                </div>
                <div>
                    <div class="flex items-center justify-between">
                        <label
                            class="block text-sm font-medium leading-6 text-gray-900"
                            for="password"
                            >新密码</label>
                    </div>
                    <div class="mt-2">
                        <input
                            id="password"
                            v-model="password"
                            autocomplete="current-password"
                            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                            name="password"
                            required
                            type="password"
                        />
                    </div>
                </div>
                <div>
                    <div class="flex items-center justify-between">
                        <label
                            class="block text-sm font-medium leading-6 text-gray-900"
                            for="password"
                            >确认新密码</label>
                    </div>
                    <div class="mt-2">
                        <input
                            id="password"
                            v-model="password"
                            autocomplete="current-password"
                            class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                            name="password"
                            required
                            type="password"
                        />
                    </div>
                </div>

                <div>
                    <button
                        :disabled="isLoading"
                        class="flex w-full justify-center rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
                        type="submit"
                    >
                        {{ isLoading ? '登录中...' : '确定' }}
                    </button>
                </div>
            </form>

            <p v-if="errorMessage" class="mt-2 text-sm text-red-600">
                {{ errorMessage }}
            </p>

            
        </div>
   
      
   
        
      
  </template>
  
  <script>
  export default {
    data() {
      return {
        username: "",
        email: "",
      };
    },
    methods: {
      handleForgotPassword() {
        // 密码找回逻辑
        alert(`密码重置链接已发送至邮箱：${this.email}`);
      },
    },
  };
  </script>
  
  
>>>>>>> 1d23cdb12690d53191e1c950fbd9599574a920f8
  