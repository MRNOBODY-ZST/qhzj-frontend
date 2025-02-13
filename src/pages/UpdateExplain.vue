<template>

  <div class="flex justify-center items-center min-h-screen bg-gray-100 font-sans">
    <div class="w-full max-w-md bg-white rounded-xl shadow-xl p-6 md:p-8">
      <div class="border-b border-gray-300 pb-4 mb-4">
        <h3 class="text-xl font-bold text-gray-900 mb-2">版本更新</h3>
        <p class="text-gray-600">当前版本：<span class="font-bold text-black">1.0.0</span></p>
      </div>

      <div class="border-b border-gray-300 pb-4 mb-4">
        <h4 class="text-lg font-semibold text-gray-800 mb-3">更新内容</h4>
        <ul class="list-disc list-inside text-gray-700 space-y-2">
          <li>更新 Z-Launcher 版本至 v1.1.3-beta</li>
          <li>更新应用商店版本至 v2.60</li>
          <li>修复品显显示错误</li>
          <li>浏览器默认主页改为 http://n1.nokia.com/cn</li>
          <li>修复部分手机拔插可能出现的倾斜错误</li>
          <li>修正高覆盖时扬声器外放破音问题</li>
          <li>提升扬声器音量稳定性</li>
          <li>提升蓝牙连接稳定性</li>
          <li>加强视频播放的暂停/快进/快速滚动</li>
          <li>加强部分 App 运行效率，如电子邮件、应用商店等</li>
        </ul>
      </div>

      <div class="relative w-full bg-gray-200 rounded-full h-6 overflow-hidden mb-6">
        <div
          class="absolute left-0 top-0 h-full bg-green-500 text-white text-sm font-medium flex items-center justify-center rounded-full"
          :style="{ width: progress + '%' }"
        >
          {{ progress }}%
        </div>
      </div>

      <div class="flex justify-between space-x-4">
        <button
          class="w-full bg-blue-600 text-white py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
          @click="updateNow"
        >
          点击更新
        </button>
        <button
          class="w-full bg-gray-300 text-gray-800 py-3 rounded-lg shadow-md hover:bg-gray-400 transition"
          @click="downloadPackage"
        >
          退出
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const progress = ref(44);

const updateNow = () => {
  alert("正在更新...");
};

const downloadPackage = () => {
  alert("已退出更新页面。");
};
</script>

