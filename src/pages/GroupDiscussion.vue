<template>
    <TemplatePage>
        <div class="flex h-[87vh] mt-[-34px] ml-[-26px] font-sans border">
            <!-- 左侧小组群列表 -->
            <div
                class="w-1/4 bg-gray-100 border-r border-gray-200 overflow-y-auto shadow-sm"
            >
                <div
                    v-for="(group, index) in groupList"
                    :key="group.id"
                    :class="[
                        'flex items-center p-3 border-b border-gray-200 cursor-pointer transition-colors duration-200',
                        {
                            'bg-blue-50': activeGroup === index,
                            'hover:bg-gray-50': activeGroup !== index
                        }
                    ]"
                    @click="selectGroup(index)"
                >
                    <div
                        class="w-10 h-10 rounded-full overflow-hidden mr-3 shadow-md"
                    >
                        <img
                            class="w-full h-full object-cover"
                            :src="group.avatar"
                            alt="avatar"
                        />
                    </div>
                    <div class="flex-1">
                        <div class="font-medium text-gray-900">
                            {{ group.name }}
                        </div>
                        <div class="text-sm text-gray-500">
                            {{ group.lastMessage }}
                        </div>
                    </div>
                </div>
            </div>
            <!-- 右侧聊天页面 -->
            <div class="flex-1 flex flex-col">
                <div
                    class="p-4 bg-gray-50 border-b border-gray-200 font-medium text-gray-900 shadow-sm"
                >
                    {{
                        activeGroup !== null
                            ? groupList[activeGroup].name
                            : '请选择一个小组群'
                    }}
                </div>
                <div class="flex-1 p-4 overflow-y-auto bg-white">
                    <div
                        v-for="(message, index) in activeGroup !== null
                            ? groupList[activeGroup].messages
                            : []"
                        :key="index"
                        :class="[
                            'flex items-start mb-4',
                            message.sender === 'me'
                                ? 'justify-end'
                                : 'justify-start'
                        ]"
                    >
                        <div
                            v-if="message.sender === 'other'"
                            class="w-8 h-8 rounded-full overflow-hidden mr-3 shadow-md"
                        >
                            <img
                                class="w-full h-full object-cover"
                                :src="message.avatar"
                                alt="avatar"
                            />
                        </div>
                        <div class="flex flex-col max-w-sm">
                            <div
                                v-if="message.sender === 'other'"
                                class="flex items-center mb-1"
                            >
                                <span
                                    class="text-xs font-medium text-gray-700 mr-2"
                                    >{{ message.nickname }}</span
                                >
                                <span class="text-xs text-gray-500">{{
                                    message.time
                                }}</span>
                            </div>
                            <div
                                :class="[
                                    'p-2 rounded-lg shadow-sm transition-colors duration-200 text-sm',
                                    message.sender === 'me'
                                        ? 'bg-blue-500/90 text-white'
                                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                ]"
                            >
                                {{ message.text }}
                            </div>
                        </div>
                        <div
                            v-if="message.sender === 'me'"
                            class="w-8 h-8 rounded-full overflow-hidden ml-3 shadow-md"
                        >
                            <img
                                class="w-full h-full object-cover"
                                :src="myAvatar"
                                alt="avatar"
                            />
                        </div>
                    </div>
                </div>
                <!-- 发送消息 -->
                <div
                    class="flex p-3 border-t border-gray-200 bg-gray-50 shadow-sm"
                >
                    <input
                        v-model="newMessage"
                        type="text"
                        placeholder="输入消息"
                        class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200 focus:shadow-md"
                        @keyup.enter="sendMessage"
                    />
                    <button
                        @click="sendMessage"
                        class="ml-3 px-4 py-3 bg-blue-500/100 text-white font-semibold rounded-lg hover:bg-blue-600/90 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 shadow-md hover:shadow-lg"
                    >
                        发送
                    </button>
                </div>
            </div>
        </div>
    </TemplatePage>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import TemplatePage from '@/components/Template.vue';

interface AllGroupDiscussion {
    id: number;
    name: string;
    avatar: string;
    lastMessage: string;
    messages: Array<{
        sender: string;
        text: string;
        avatar?: string;
        nickname?: string;
        time: string;
    }>;
}

interface PostCommentResponse {
    success: boolean;
    message?: string;
    data?: any;
}

const activeGroup = ref<number | null>(null);
const newMessage = ref('');
const myAvatar = ref(
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.2&w=160&h=160&q=80'
);
const groupList = ref<AllGroupDiscussion[]>([]);

const route = useRoute();

// 获取所有讨论组的 API 接口
const fetchAllGroupDiscussions = async () => {
    try {
        const response = await axios.post<AllGroupDiscussion[]>(
            '/api/groupdiscussion/allGroupDiscussion'
        );
        groupList.value = response.data;
    } catch (error) {
        console.error('Error fetching group discussions:', error);
    }
};

// 发送评论的 API 接口
const postComment = async (groupId: string, content: string, multimedia: boolean): Promise<PostCommentResponse> => {
    try {
        const response = await axios.post<PostCommentResponse>(
            `/api/groupdiscussion/${groupId}?content=${content}&multimedia=${multimedia}`,
            {},
            {
                headers: {}
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error posting comment:', error);
        throw error;
    }
};

onMounted(() => {
    fetchAllGroupDiscussions();

    // 根据路由参数设置当前激活的小组
    const groupId =
        typeof route.params.id === 'string'
            ? parseInt(route.params.id, 10)
            : NaN;
    const index = groupList.value.findIndex((group) => group.id === groupId);
    if (index !== -1) {
        activeGroup.value = index;
    }
});

// 选择小组
const selectGroup = (index: number) => {
    activeGroup.value = index;
};

// 发送消息
const sendMessage = async () => {
    if (newMessage.value.trim() === '' || activeGroup.value === null) return;

    const currentTime = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });

    // 调用 API 接口发送消息
    try {
        const groupId = groupList.value[activeGroup.value].id.toString();
        const response = await postComment(groupId, newMessage.value.trim(), false);

        if (response.success) {
            // 如果 API 调用成功，更新本地消息列表
            groupList.value[activeGroup.value].messages.push({
                sender: 'me',
                text: newMessage.value.trim(),
                time: currentTime
            });
            groupList.value[activeGroup.value].lastMessage = newMessage.value.trim();
            newMessage.value = '';
        } else {
            console.error('Failed to post comment:', response.message);
        }
    } catch (error) {
        console.error('Error posting comment:', error);
    }
};
</script>
