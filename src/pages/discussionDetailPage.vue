<template>
  <Template>
    <DiscussionDetailComponent
      v-if="discussion"
      :discussion="discussion"
      @replyAdded="handleReplyAdded"
    />
    <div v-else-if="loading" class="text-center py-4">
      <p class="text-lg">加载讨论中...</p>
    </div>
    <div v-else-if="error" class="text-center py-4 text-red-600">
      <p class="text-lg">{{ error }}</p>
    </div>
  </Template>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import Template from '@/components/Template.vue'
import DiscussionDetailComponent from '@/components/discussionDetailComponent.vue'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const route = useRoute()

interface Reply {
  id: string;  // 更改为 string 类型以匹配后端的 bigint
  userId: string;
  topic_id: string;
  content: string;
  createTime: string;
  updateTime: string;
}

interface Discussion {
  id: number;
  userId: string;
  title: string;
  content: string;
  createTime: string;
  updateTime: string;
  isOpen: boolean;
  replies: Reply[];
}

const discussion = ref<Discussion | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const fetchDiscussion = async () => {
  try {
    const response = await axios({
      method: 'post',
      url: `http://localhost:8080/api/discussion/${route.params.discussionId}`,
      headers: {
        'Authorization': userStore.token,
      }
    })
    
    if (response.data && response.data.code === 200 && response.data.data) {
      discussion.value = response.data.data
    } else {
      throw new Error(response.data.message || 'Unexpected response format')
    }
  } catch (error) {
    console.error('Error fetching discussion:', error)
    // error.value = 'Failed to load discussion. Please try again later.'
  } finally {
    loading.value = false
  }
}

const handleReplyAdded = async (newReply: { replyId: string, content: string }) => {
  if (!discussion.value) return;
  
  try {
    const response = await axios({
      method: 'post',
      url: `http://localhost:8080/api/discussion/createReply/${newReply.replyId}`,
      headers: {
        'Authorization': userStore.token,
      },
      data: { content: newReply.content }
    })
    
    if (response.data && response.data.code === 200) {
      // 重新获取讨论数据以获得最新的回复
      await fetchDiscussion()
      alert('回复已成功添加！');
    } else {
      throw new Error(response.data.message || 'Failed to add reply')
    }
  } catch (error) {
    console.error('Error adding reply:', error)
    alert('添加回复失败，请稍后重试。');
  }
}

onMounted(fetchDiscussion)
</script>