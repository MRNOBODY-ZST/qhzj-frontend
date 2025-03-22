<template>
    <Template>
        <groupDiscussionCreateComponent
            :is-open="isCreateModalOpen"
            @close="closeCreateModal"
            @submit="createGroupDiscussion"
        />
    </Template>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';
import { useUserStore } from '@/stores/userStore';
import Template from '@/components/Template.vue';
import groupDiscussionCreateComponent from '@/components/groupDiscussionCreateComponent.vue';

const userStore = useUserStore();

interface GroupDiscussion {
    id: number;
    title: string;
    groupDiscussionMember: {
        id: number;
        userId: string;
        joinTime: string;
        memberRole: number;
    }[];
}

const isCreateModalOpen = ref(true); 

const closeCreateModal = () => {
    isCreateModalOpen.value = false;
};

const createGroupDiscussion = async (data: { title: string; content: string; avatar: File | null }) => {
    try {
        const requestData = {
            title: data.title,
            groupDiscussionMember: [
                {
                    id: 1, // 假设这是第一个成员
                    userId: userStore.userId, // 使用当前用户的 ID
                    joinTime: new Date().toISOString(), // 当前时间
                    memberRole: 2 // 假设角色为 2（普通成员）
                }
            ]
        };

        const response = await axios({
            method: 'post',
            url: 'http://localhost:8080/api/groupdiscussion/createGroupDiscussion',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': userStore.token 
            },
            data: JSON.stringify(requestData)
        });

        if (response.data && response.data.data) {
            console.log('讨论组创建成功:', response.data.data);
            closeCreateModal();
        } else {
            console.error('Unexpected response format:', response.data);
        }
    } catch (error) {
        console.error('创建讨论组失败:', error);
    }
};
</script>