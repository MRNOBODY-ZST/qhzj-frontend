<template>
    <!-- Main container with 16px padding -->
    <div>
        <!-- Layout container -->
        <div class="flex flex-col lg:flex-row">
            <!-- Contacts sidebar -->
            <div class="w-full lg:w-60 xl:w-72 mb-5 lg:mb-0">
                <div class="bg-white rounded-lg shadow-md border border-gray-200 h-[calc(100vh-150px)] flex flex-col">
                    <!-- Search header -->
                    <div class="p-5 border-b border-gray-200">
                        <div class="relative w-full">
                            <input type="text"
                                class="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 border-gray-200 focus:border-gray-300 focus:ring focus:ring-gray-200 focus:ring-opacity-50"
                                placeholder="搜索历史记录..." />
                            <MagnifyingGlassIcon
                                class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        </div>
                    </div>

                    <!-- Contacts list -->
                    <div
                        class="flex-1 overflow-y-auto scrollbar scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                        <div v-for="contact in contacts" :key="contact.id"
                            class="flex items-center justify-between py-4 px-5 cursor-pointer hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                            :class="{ 'bg-gray-50': contact.active }">
                            <div class="flex items-center flex-1" @click="selectContact(contact)">
                                <div>
                                    <h3 class="text-sm font-semibold text-gray-900">{{ contact.name }}</h3>
                                    <p class="text-sm text-gray-500">{{ contact.date }}</p>
                                </div>
                            </div>
                            <button @click.stop="deleteContact(contact.id)"
                                class="ml-4 p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-gray-100 transition-colors duration-200">
                                <TrashIcon class="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    <!-- Add new chat button -->
                    <div class="p-4 border-t border-gray-200">
                        <button @click="createNewChat()"
                            class="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200">
                            <PlusIcon class="h-5 w-5" />
                            <span>新建对话</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Chat area -->
            <div class="flex-1 lg:ml-4 xl:ml-6">
                <div class="bg-white rounded-lg shadow-md border border-gray-200 flex flex-col h-[calc(100vh-150px)]">
                    <!-- Chat header -->
                    <div class="p-4 flex items-center">
                        <div class="flex items-center">
                            <div class="relative">
                                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                    <img src="@/assets/icons/smulogo.svg">
                                </div>
                            </div>
                            <div class="ml-3">
                                <h2 class="text-base font-semibold text-gray-900">AI助教</h2>
                                <div class="flex items-center">
                                    <span class="text-sm font-medium text-gray-500">上海海事大学</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Messages area -->
                    <div ref="messagesContainer" class="flex-1 p-6 overflow-y-auto space-y-4">
                        <template v-if="contacts.length > 0 && messages.length > 0">
                            <div v-for="message in messages" :key="message.content" class="flex items-start"
                                :class="message.type === 'sent' ? 'justify-end' : ''">
                                <!-- Received Message -->
                                <template v-if="message.type === 'received'">
                                    <div>
                                        <div class="mt-1 bg-gray-100 rounded-2xl py-2 px-4 text-sm text-gray-800"
                                            v-html="formatMessageContent(message.content)"></div>
                                    </div>
                                </template>

                                <!-- Sent Message -->
                                <template v-else>
                                    <div class="flex items-start justify-end space-x-3">
                                        <div class="flex flex-col items-end">
                                            <div class="flex items-center space-x-2">
                                                <span class="font-medium text-sm text-gray-500">{{ message.user.name
                                                    }}</span>
                                            </div>
                                            <div class="mt-1 bg-blue-500 rounded-2xl py-2 px-4 text-sm text-white"
                                                v-html="formatMessageContent(message.content)"></div>
                                        </div>
                                        <img :src="message.user.avatar" class="w-8 h-8 rounded-full" />
                                    </div>
                                </template>
                            </div>
                        </template>
                    </div>

                    <!-- Input area -->
                    <div class="p-4">
                        <div class="relative">
                            <textarea v-model="newMessage" @keyup="handleKeyPress" @keydown.shift.enter.prevent rows="5"
                                placeholder="给AI助教发送信息 ..."
                                class="w-full p-2 border border-gray-300 rounded-lg resize-none overflow-y-auto focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10 pb-10"></textarea>
                            <button @click="sendMessage"
                                class="absolute right-4 bottom-4 bg-blue-500 text-white rounded-full p-2 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <BarsArrowUpIcon class="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import {
    MagnifyingGlassIcon,
    TrashIcon,
    PlusIcon,
    BarsArrowUpIcon
} from '@heroicons/vue/24/outline'

const contacts = ref([])
const currentChat = ref(null)
const messages = ref([])
const newMessage = ref('')
const messagesContainer = ref(null)

// 保存所有对话的消息记录
const chatHistory = ref({})

const deleteContact = (id) => {
    if (confirm('确认删除这条对话记录吗？')) {
        contacts.value = contacts.value.filter(contact => contact.id !== id)
        delete chatHistory.value[id] // 删除该对话的消息记录

        if (currentChat.value?.id === id && contacts.value.length > 0) {
            selectContact(contacts.value[0])
        } else if (contacts.value.length === 0) {
            currentChat.value = null
            messages.value = []
        }
    }
}

const selectContact = (contact) => {
    contacts.value.forEach(c => c.active = c.id === contact.id)
    currentChat.value = contact
    // 切换对话时加载消息记录
    messages.value = chatHistory.value[contact.id] || []
    scrollToBottom()
}

const createNewChat = (autoReply = true) => {
    const newChat = {
        id: Date.now(),
        name: `新对话 ${contacts.value.length + 1}`,
        date: new Date().toISOString().split('T')[0],
        active: true
    }

    contacts.value.forEach(contact => contact.active = false)
    contacts.value.unshift(newChat)
    currentChat.value = newChat
    messages.value = []
    chatHistory.value[newChat.id] = [] // 初始化消息记录

    if (autoReply) {
        setTimeout(() => {
            const replyMessage = {
                type: 'received',
                content: '你好，我是你的AI助教，有什么可以帮助你的吗？',
            }
            messages.value.push(replyMessage)
            chatHistory.value[newChat.id].push(replyMessage) // 保存自动回复
            scrollToBottom()
        }, 100)
    }
}

const formatMessageContent = (content) => {
    return content.replace(/ /g, '&nbsp;').replace(/\n/g, '<br>')
}

const handleKeyPress = (e) => {
    if (e.shiftKey && e.key === 'Enter') {
      // 按下 Shift + Enter 时，仅插入换行符
      e.preventDefault();
      newMessage.value += '\n';
    } else if (e.key === 'Enter' && !e.shiftKey) {
      // 按下 Enter 时发送消息
      e.preventDefault();
      sendMessage();
    }
  };

const sendMessage = () => {
    if (!newMessage.value.trim()) return

    if (!currentChat.value) {
        createNewChat(false)
    }

    const sentMessage = {
        type: 'sent',
        user: {
            name: '奚欣宇',
            avatar: 'src/assets/icons/smulogo.svg'
        },
        content: newMessage.value,
    }
    messages.value.push(sentMessage)
    chatHistory.value[currentChat.value.id].push(sentMessage) // 保存消息记录
    newMessage.value = ''
    nextTick(() => scrollToBottom())
}

const scrollToBottom = () => {
    if (messagesContainer.value) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
}

onMounted(() => {
    nextTick(() => scrollToBottom())
})
</script>