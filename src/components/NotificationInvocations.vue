<template>
    <div>
      <button @click="showNotification">消息通知调用测试</button>
    </div>
  </template>
  
  <script setup>
  import { getCurrentInstance } from 'vue'
  
  // 获取当前组件实例
  const { proxy } = getCurrentInstance()
  
  // 调用全局通知方法
  const showNotification = () => {
    proxy.$notify('https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80',
    'John Doe', 
    'Sent you an invite to connect.', 6000)
  }
  </script>