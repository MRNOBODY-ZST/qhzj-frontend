<template>
<<<<<<< HEAD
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
=======
    <div class="page-container">
      <!-- 系统更新卡片 -->
      <div class="system-update shadow-xl bg-white p-8 rounded-lg">
        <!-- 更新版本信息 -->
        <div class="update-section">
          <h3 class="text-xl font-bold leading-6 text-gray-900 mb-4">版本更新</h3>
          <p class="text-gray-600 text-base">当前版本：<span class="font-bold text-black">1.0.0</span></p>
        </div>
  
        <!-- 更新内容列表 -->
        <div class="update-details mt-8">
          <h4 class="text-lg font-semibold text-gray-800 mb-4">更新内容</h4>
          <ul class="list-disc list-inside text-gray-700 text-base">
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
  
        <!-- 进度条 -->
        <div class="progress-bar mt-8 relative w-full bg-gray-200 rounded-full h-6 overflow-hidden">
          <div
            class="progress absolute left-0 top-0 h-full bg-green-500 text-white text-sm font-medium flex items-center justify-center"
            :style="{ width: progress + '%' }"
          >
            {{ progress }}%
          </div>
        </div>
  
        <!-- 按钮 -->
        <div class="buttons mt-8 flex justify-between">
          <button
            class="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition"
            @click="updateNow"
          >
           点击更新
          </button>
          <button
            class="bg-gray-300 text-gray-800 px-6 py-3 rounded-lg shadow-lg hover:bg-gray-400 transition"
            @click="downloadPackage"
          >
            退出
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        progress: 44 // 更新进度百分比
      };
    },
    methods: {
      updateNow() {
        alert("正在更新...");
      }
      
    }
  };
  </script>
  
  <style scoped>
  /* 页面容器样式，居中对齐 */
  .page-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: #f3f4f6;
    font-family: Arial, sans-serif;
  }
  
  /* 系统更新卡片样式 */
  .system-update {
    width: 600px;
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
  
  /* 更新内容样式 */
  .update-section,
  .update-details {
    border-bottom: 1px solid #e5e7eb;
    padding-bottom: 12px;
    margin-bottom: 12px;
  }
  
  .update-details ul {
    margin: 0;
    padding: 0;
  }
  
  .update-details li {
    margin: 8px 0;
  }
  
  /* 进度条样式 */
  .progress-bar {
    position: relative;
    height: 24px;
    background-color: #e0e0e0;
    border-radius: 12px;
  }
  
  .progress {
    height: 100%;
    background-color: #659dec;
    text-align: center;
    border-radius: 12px;
    line-height: 24px;
    white-space: nowrap;
    overflow: hidden;
  }
  
  /* 按钮样式 */
  .buttons button {
    padding: 12px 24px;
    border: none;
    font-size: 16px;
    cursor: pointer;
    border-radius: 8px;
    transition: background-color 0.3s ease;
  }
  
  .buttons button:hover {
    opacity: 0.9;
  }
  
  /* 响应式设计 */
  @media (max-width: 768px) {
    .system-update {
      width: 90%;
    }
  }
  </style>
  
>>>>>>> 1d23cdb12690d53191e1c950fbd9599574a920f8
