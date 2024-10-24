<template>
  <div class="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl md:col-span-2">
    <div class="px-4 py-6 sm:p-8">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          {{ discussion.title }}
        </h2>
        <span :class="[
          discussion.isOpen ? 'bg-purple-50 text-purple-700 ring-purple-600/20' : 'bg-green-50 text-green-700 ring-green-600/20',
          'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset'
        ]">
          {{ discussion.isOpen ? 'Closed' : 'Open' }}
        </span>
      </div>
      
      <div class="mt-2 flex items-center text-sm text-gray-500">
        <span>发布者: {{ discussion.userId || '未知用户' }}</span>
        <span class="mx-2">•</span>
        <time v-if="discussion.createTime" :datetime="discussion.createTime">
          {{ formatDateTime(discussion.createTime) }}
        </time>
        <span v-else>未知日期</span>
      </div>
    
      <div class="mt-6 text-sm text-gray-700">
        <p>{{ discussion.content }}</p>
      </div>
    
      <div v-if="discussion.updateTime" class="mt-4 text-sm text-gray-500">
        最后更新: {{ formatDateTime(discussion.updateTime) }}
      </div>

      <!-- 回复部分 -->
      <div v-if="discussion.replies && discussion.replies.length > 0" class="mt-8">
        <h3 class="text-lg font-semibold mb-4">回复</h3>
        <ul class="space-y-4">
          <li v-for="reply in discussion.replies" :key="reply.id" 
              class="bg-gray-50 rounded-md p-4">
            <p class="text-sm text-gray-700">{{ reply.content }}</p>
            <div class="mt-2 text-xs text-gray-500">
              <span>回复者: {{ reply.userId }}</span>
              <span class="mx-2">•</span>
              <time :datetime="reply.createTime">
                {{ formatDateTime(reply.createTime) }}
              </time>
            </div>
          </li>
        </ul>
      </div>
      <div v-else class="mt-8 text-gray-500">
        暂无回复
      </div>

      <!-- 添加回复表单 -->
      <div class="mt-8">
        <h3 class="text-lg font-semibold mb-4">添加回复</h3>
        <form @submit.prevent="submitReply" class="space-y-4">
          <div>
            <label for="replyContent" class="block text-sm font-medium text-gray-700">
              回复内容
            </label>
            <textarea
              id="replyContent"
              v-model="newReply.content"
              rows="3"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              required
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              提交回复
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Reply {
  id: string;
  userId: string;
  topic_id: string;
  content: string;
  createTime: string;
  updateTime: string;
}

interface Discussion {
  id: number;
  userId: string | null;
  title: string;
  content: string;
  createTime: string | null;
  updateTime: string | null;
  isOpen: boolean;
  replies?: Reply[];
}

const props = defineProps<{
  discussion: Discussion
}>();

const emit = defineEmits(['replyAdded']);

const newReply = ref({ content: '' });

const formatDateTime = (dateString: string | null): string => {
  if (!dateString) return '日期未知';
  
  try {
    const date = new Date(dateString.replace(' ', 'T'));
    if (isNaN(date.getTime())) {
      return '无效日期';
    }
    
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(date);
  } catch (error) {
    console.error('日期解析错误:', error);
    return '日期错误';
  }
};

const submitReply = () => {
  if (newReply.value.content.trim()) {
    emit('replyAdded', {
      replyId: props.discussion.id.toString(),
      content: newReply.value.content
    });
    newReply.value.content = '';
  }
};
</script>

<style scoped>
/* 如果需要，可以在这里添加组件特定的样式 */
</style>