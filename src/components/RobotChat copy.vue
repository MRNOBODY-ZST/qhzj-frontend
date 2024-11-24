<template>
    <div class="h-screen flex">
        <!-- Sidebar -->
        <div class="w-72 flex flex-col border-r border-gray-200">
          <!-- Search -->
          <div class="h-16 flex items-center px-3 border-b border-gray-200">
            <div class="relative w-full">
              <MagnifyingGlassIcon class="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="搜索对话..."
                class="w-full pl-10 pr-4 py-2 border rounded-md text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
    
          <!-- Chat History -->
          <div class="flex-1 overflow-hidden">
            <div class="-my-2">
              <div class="inline-block min-w-full align-middle">
                <div class="overflow-y-auto max-h-[calc(100vh-8rem)]">
                  <div class="space-y-1 p-2">
                    <button v-for="chat in filteredChats" :key="chat.id"
                      @click="selectChat(chat.id)"
                      class="w-full flex items-center space-x-3 px-3 py-2 text-sm rounded-lg hover:bg-gray-100"
                      :class="{'bg-blue-50 text-blue-600': chat.id === currentChatId}">
                      <ChatBubbleLeftIcon class="h-5 w-5" />
                      <span class="flex-1 truncate text-left">{{ chat.title }}</span>
                      <button v-if="chat.id === currentChatId" @click.stop="deleteChat(chat.id)" 
                        class="p-1 rounded-full hover:bg-gray-200">
                        <TrashIcon class="h-4 w-4 text-gray-400" />
                      </button>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
    
          <!-- New Chat Button -->
          <div class="p-3 border-t">
            <button @click="createNewChat" 
              class="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
              <PlusIcon class="h-5 w-5 mr-2" />
              新对话
            </button>
          </div>
        </div>
    
        <!-- Main Chat -->
        <div class="flex-1 flex flex-col">
          <!-- Messages -->
          <div class="flex-1 overflow-hidden">
            <div class="-my-2">
              <div class="inline-block min-w-full align-middle">
                <div class="overflow-y-auto max-h-[calc(100vh-8rem)]" ref="messageContainer">
                  <div class="p-4 space-y-6">
                    <!-- Rest of the message content remains the same -->
                  </div>
                </div>
              </div>
            </div>
          </div>
    
          <!-- Input Area -->
          <div class="border-t p-4">
            <div class="flex items-start space-x-3">
              <div class="flex-1 overflow-hidden">
                <div class="-my-2">
                  <div class="inline-block min-w-full align-middle">
                    <div class="overflow-y-auto max-h-[200px]">
                      <textarea
                        v-model="newMessage"
                        @input="autoResize"
                        @keydown.enter.prevent="handleEnter"
                        ref="messageInput"
                        rows="1"
                        class="w-full resize-none border-0 bg-transparent p-2 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm"
                        placeholder="输入消息..."
                      />
                    </div>
                  </div>
                </div>
              </div>
  
            <div class="flex-shrink-0 flex items-center space-x-2">
              <button
                @click="sendMessage"
                :disabled="!canSend"
                class="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <PaperAirplaneIcon class="h-4 w-4 mr-2" />
                发送
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted, computed } from 'vue'
  import {
    ChatBubbleLeftIcon,
    UserIcon,
    SparklesIcon,
    PlusIcon,
    TrashIcon,
    DocumentDuplicateIcon,
    ArrowPathIcon,
    PaperAirplaneIcon,
    MagnifyingGlassIcon,
  } from '@heroicons/vue/24/outline'
  
  const searchQuery = ref('')
  const messages = ref([])
  const newMessage = ref('')
  const messageInput = ref<HTMLTextAreaElement | null>(null)
  const chatHistory = ref([])
  const currentChatId = ref(null)
  const messageContainer = ref(null)
  
  const filteredChats = computed(() => {
    if (!searchQuery.value) return chatHistory.value
    return chatHistory.value.filter(chat => 
      chat.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  })
  
  const canSend = computed(() => newMessage.value.trim().length > 0)
  
  const autoResize = () => {
    if (!messageInput.value) return
    messageInput.value.style.height = 'auto'
    messageInput.value.style.height = `${messageInput.value.scrollHeight}px`
  }
  
  const handleEnter = (e: KeyboardEvent) => {
    if (e.shiftKey) return
    sendMessage()
  }
  
  const sendMessage = async () => {
    if (!canSend.value) return
    
    const message = newMessage.value
    newMessage.value = ''
    
    messages.value.push({
      message,
      is_bot: false,
      timestamp: new Date().toISOString()
    })
  
    scrollToBottom()
    
    setTimeout(() => {
      messages.value.push({
        message: '我正在思考回复...',
        is_bot: true,
        timestamp: new Date().toISOString()
      })
      scrollToBottom()
    }, 1000)
  }
  
  const scrollToBottom = () => {
    if (messageContainer.value) {
      messageContainer.value.scrollTop = messageContainer.value.scrollHeight
    }
  }
  
  const createNewChat = () => {
    const newId = chatHistory.value.length + 1
    chatHistory.value.push({
      id: newId,
      title: `新对话 ${newId}`,
    })
    selectChat(newId)
  }
  
  const selectChat = (chatId: number) => {
    currentChatId.value = chatId
    messages.value = []
  }
  
  const deleteChat = (chatId: number) => {
    const index = chatHistory.value.findIndex(chat => chat.id === chatId)
    if (index !== -1) {
      chatHistory.value.splice(index, 1)
      if (currentChatId.value === chatId) {
        currentChatId.value = null
        messages.value = []
      }
    }
  }
  
  const copyMessage = (message: string) => {
    navigator.clipboard.writeText(message)
  }
  
  const regenerateResponse = (messageIndex: number) => {
    messages.value = messages.value.slice(0, messageIndex)
    sendMessage()
  }
  
  onMounted(() => {
    scrollToBottom()
  })
  </script>
  
  <style scoped>
  .chat-history-scroll {
    height: calc(100vh - 8rem);
    overflow-y: scroll;
    margin-right: -8px;
    padding-right: 8px;
  }
  
  .message-scroll {
    height: calc(100vh - 8rem);
    overflow-y: scroll;
    margin-right: -8px;
    padding-right: 8px;
  }
  
  .input-scroll {
    max-height: 200px;
    overflow-y: auto;
    margin-right: -8px;
    padding-right: 8px;
  }
  
  .chat-history-scroll::-webkit-scrollbar,
  .message-scroll::-webkit-scrollbar,
  .input-scroll::-webkit-scrollbar {
    display: none;
  }
  
  .chat-history-scroll:hover::-webkit-scrollbar,
  .message-scroll:hover::-webkit-scrollbar,
  .input-scroll:hover::-webkit-scrollbar {
    display: block;
    width: 8px;
  }
  
  .chat-history-scroll::-webkit-scrollbar-track,
  .message-scroll::-webkit-scrollbar-track,
  .input-scroll::-webkit-scrollbar-track {
    background: transparent;
  }
  
  .chat-history-scroll::-webkit-scrollbar-thumb,
  .message-scroll::-webkit-scrollbar-thumb,
  .input-scroll::-webkit-scrollbar-thumb {
    background-color: #cbd5e1;
    border-radius: 4px;
    border: 2px solid transparent;
    background-clip: content-box;
  }
  
  .chat-history-scroll,
  .message-scroll,
  .input-scroll {
    scrollbar-width: thin;
    scrollbar-color: #cbd5e1 transparent;
  }
  
  textarea {
    font-family: inherit;
    line-height: 1.5;
  }
  </style>