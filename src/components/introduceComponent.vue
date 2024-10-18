<template>
  <div class="course-intro">
    <h1 class="text-lg font-bold mb-4">课程介绍</h1>
    <textarea
      v-model="courseDescription"
      placeholder="请输入课程介绍..."
      class="w-full h-40 p-2 border border-gray-300 rounded"
    ></textarea>
    
    <button @click="startCourse" class="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
      开始
    </button>
    
    <h2 class="text-md font-semibold mt-4">预览：</h2>
    <div class="preview border border-gray-300 p-2 rounded">
      <p v-if="courseDescription">{{ courseDescription }}</p>
      <p v-else>暂无内容</p>
    </div>

    <div v-if="message" class="mt-4 text-green-600 font-semibold">{{ message }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const courseDescription = ref('')
const message = ref('')

const startCourse = () => {
  if (courseDescription.value.trim()) {
    message.value = '课程已开始！'
  } else {
    message.value = '请先输入课程介绍。'
  }
}
</script>

<style scoped>
.course-intro {
  max-width: 600px;
  margin: auto;
}
textarea {
  resize: none;
}
.preview {
  min-height: 100px;
  background-color: #f9f9f9;
}
button {
  transition: background-color 0.3s;
}
button:hover {
  background-color: #0056b3;
}
</style>
