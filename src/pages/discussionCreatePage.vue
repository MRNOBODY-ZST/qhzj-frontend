<template>
    <Template>
      <DiscussionComponent
        v-if="discussions.length"
        :discussions="discussions"
      />
      <discussionCreateComponent
        :is-open="isCreateModalOpen"
        :discussions="discussions"
        @close="closeCreateModal"
        @submit="createDiscussion"
      />
    </Template>
  </template>
  
  <script setup lang="ts">
  import Template from '@/components/Template.vue'
  import DiscussionComponent from '@/components/discussionComponent.vue'
  import discussionCreateComponent from '@/components/discussionCreateComponent.vue'
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  import { useUserStore } from '@/stores/userStore'
  
  const userStore = useUserStore()
  
  interface Discussion {
    id: number;
    userId: string;
    title: string;
    content: string;
    createTime: string;
    updateTime: string;
    isOpen: boolean;
  }
  
  const discussions = ref<Discussion[]>([])
  const isCreateModalOpen = ref(false)
  
  const closeCreateModal = () => {
    isCreateModalOpen.value = false
  }
  
  const createDiscussion = async (newDiscussion: { title: string; content: string }) => {
    try {
      const response = await axios({
        method: 'post',
        url: 'http://localhost:8080/api/discussion/createTopic',
        headers: {
          'Authorization': userStore.token,
        },
        data: {
          user_id: 123123123,
          title: newDiscussion.title,
          content: newDiscussion.content,
          isOpen: true
        }
      })
  
      if (response.data && response.data.data) {
        discussions.value.unshift(response.data.data)
        closeCreateModal()
      } else {
        console.error('Unexpected response format:', response.data)
      }
    } catch (error) {
      console.error('创建新讨论失败:', error)
    }
  }
  
  const openCreateModal = () => {
    isCreateModalOpen.value = true
  }
  

  </script>