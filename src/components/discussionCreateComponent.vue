<template>
  <div class="bg-white p-6 rounded-lg shadow">
    <h2 class="text-xl font-semibold text-gray-900 mb-4">新建讨论</h2>
    <form @submit.prevent="submitForm" class="space-y-4">
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-1">标题</label>
        <input 
          type="text" 
          id="title" 
          v-model="form.title" 
          required 
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="请输入讨论标题"
        >
      </div>
      <div>
        <label for="content" class="block text-sm font-medium text-gray-700 mb-1">内容</label>
        <div id="vditor" class="w-full rounded-md overflow-hidden"></div>
      </div>
      <div class="flex justify-end">
        <button 
          type="submit" 
          class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          发布讨论
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, ref } from 'vue';
import Vditor from 'vditor';
import 'vditor/dist/index.css';

const form = reactive({
  title: '',
  content: '',
});

const vditor = ref<Vditor | null>(null);

onMounted(() => {
  vditor.value = new Vditor('vditor', {
    height: 400,
    mode: 'ir',
    placeholder: '请输入 Markdown 格式的内容...',
    toolbar: [
      'emoji', 'headings', 'bold', 'italic', 'strike', 'link', 
      '|', 
      'list', 'ordered-list', 'check', 'outdent', 'indent', 
      '|', 
      'quote', 'line', 'code', 'inline-code', 
      '|', 
      'upload', 'table', 
      '|', 
      'undo', 'redo',
      '|',
      'fullscreen', 'preview'
    ],
    toolbarConfig: {
      pin: true,
    },
    cache: {
      enable: false,
    },
    preview: {
      delay: 200,
      mode: 'editor',
    },
    counter: {
      enable: true,
      type: 'markdown',
    },
    theme: 'classic',
    icon: 'material',
  });
});

const submitForm = () => {
  if (vditor.value) {
    form.content = vditor.value.getValue();
  }
  console.log('Submitting form:', form);
  // 这里添加提交表单的逻辑
};
</script>

<style scoped>
:deep(.vditor) {
  border: 1px solid #e2e8f0;
}

:deep(.vditor-toolbar) {
  border-bottom: 1px solid #e2e8f0;
  background-color: #f8fafc;
}

:deep(.vditor-ir) {
  padding: 16px;
}

:deep(.vditor-toolbar__item) {
  padding: 6px;
}

:deep(.vditor-toolbar__divider) {
  margin: 0 6px;
}
</style>