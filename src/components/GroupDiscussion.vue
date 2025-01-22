<template>
  <TemplatePage>
    <div class="flex h-[87vh] mt-[-34px] ml-[-26px] font-sans border">
      <!-- 左侧小组群列表 -->
      <div class="w-1/4 bg-gray-100 border-r border-gray-200 overflow-y-auto shadow-sm">
        <div
          v-for="(group, index) in groupList"
          :key="group.id"
          :class="['flex items-center p-3 border-b border-gray-200 cursor-pointer transition-colors duration-200', { 'bg-blue-50': activeGroup === index, 'hover:bg-gray-50': activeGroup !== index }]"
          @click="selectGroup(index)"
        >
          <div class="w-10 h-10 rounded-full overflow-hidden mr-3 shadow-md">
            <img class="w-full h-full object-cover" :src="group.avatar" alt="avatar" />
          </div>
          <div class="flex-1">
            <div class="font-medium text-gray-900">{{ group.name }}</div>
            <div class="text-sm text-gray-500">{{ group.lastMessage }}</div>
          </div>
        </div>
      </div>

      <!-- 右侧聊天页面 -->
      <div class="flex-1 flex flex-col">
        <div class="p-4 bg-gray-50 border-b border-gray-200 font-medium text-gray-900 shadow-sm">
          {{ activeGroup !== null ? groupList[activeGroup].name : '请选择一个小组群' }}
        </div>
        <div class="flex-1 p-4 overflow-y-auto bg-white">
          <div
            v-for="(message, index) in activeGroup !== null ? groupList[activeGroup].messages : []"
            :key="index"
            :class="['flex items-start mb-4', message.sender === 'me' ? 'justify-end' : 'justify-start']"
          >
            <div v-if="message.sender === 'other'" class="w-8 h-8 rounded-full overflow-hidden mr-3 shadow-md">
              <img class="w-full h-full object-cover" :src="message.avatar" alt="avatar" />
            </div>
            <div class="flex flex-col max-w-sm">
              <div v-if="message.sender === 'other'" class="flex items-center mb-1">
                <span class="text-xs font-medium text-gray-700 mr-2">{{ message.nickname }}</span>
                <span class="text-xs text-gray-500">{{ message.time }}</span>
              </div>
              <div
                :class="['p-2 rounded-lg shadow-sm transition-colors duration-200 text-sm', message.sender === 'me' ? 'bg-blue-500/90 text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200']"
              >
                {{ message.text }}
              </div>
            </div>
            <div v-if="message.sender === 'me'" class="w-8 h-8 rounded-full overflow-hidden ml-3 shadow-md">
              <img class="w-full h-full object-cover" :src="myAvatar" alt="avatar" />
            </div>
          </div>
        </div>
        
        <div class="flex p-3 border-t border-gray-200 bg-gray-50 shadow-sm">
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

<script>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import TemplatePage from '@/components/Template.vue';

export default {
  components: {
    TemplatePage,
  },
  setup() {
    const route = useRoute();
    const activeGroup = ref(0); 
    const newMessage = ref(''); 
    const myAvatar = ref('https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.2&w=160&h=160&q=80'); // 当前用户的头像

    const groupList = ref([
      {
        id: 1,
        name: '物理学习小组',
        avatar: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // 小组群头像
        lastMessage: '弦理论和圈量子引力...',
        messages: [
          { sender: 'other', text: '最近我在研究量子物理中的纠缠现象，实在是令人惊叹不已。', avatar: 'https://images.unsplash.com/photo-1491528323818-fdd1faba62cc?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nickname: 'Jack', time: '10:30 AM' },
          { sender: 'me', text: '哦？量子纠缠的确是一个极其神秘且引人深思的领域。它突破了我们传统的认知，两个粒子无论相隔多远，都能瞬间相互影响。', time: '10:32 AM' },
          { sender: 'other', text: '对，这种非定域性的关联让我们不得不重新审视时空的本质。你觉得在量子引力理论中，量子纠缠会扮演怎样的角色呢？', avatar: 'https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nickname: 'Michelle', time: '10:35 AM' },
          { sender: 'me', text: '这是个极具挑战性的问题。目前有一些理论试图将量子纠缠与时空的几何结构联系起来。', time: '10:37 AM' },
          { sender: 'other', text: '说到时空，广义相对论所描述的弯曲时空与量子场论之间的矛盾仍然是物理学的一大难题。', avatar: 'https://images.unsplash.com/photo-1491528323818-fdd1faba62cc?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nickname: 'Jack', time: '10:40 AM' },
          { sender: 'other', text: '弦理论和圈量子引力理论是目前比较有希望的方向，但它们也都面临着诸多困难。', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80', nickname: 'Jonh', time: '10:45 AM' },
        ],
      },
      {
        id: 2,
        name: '认知科学导论汇报小组',
        avatar: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // 小组群头像
        lastMessage: '别紧张，我们准备得...',
        messages: [
          { sender: 'other', text: '大家都准备好了吧？咱们马上就要进行认知科学导论的汇报了，我还是有点紧张呢。', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nickname: 'Tom', time: '09:00 AM' },
          { sender: 'me', text: '别紧张，我们准备得很充分。先说说你的部分吧，你负责介绍认知科学的起源和发展，这部分可是很重要的开场。', time: '09:05 AM' },
        ],
      },
      {
        id: 3,
        name: '马克思主义原理实践小组',
        avatar: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // 小组群头像
        lastMessage: '下个周一',
        messages: [
          { sender: 'other', text: '马克思主义原理什么时候考试', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80', nickname: 'Frank', time: '08:00 AM' },
          { sender: 'me', text: '下个周一', time: '08:05 AM' },
        ],
      },
    ]);

    onMounted(() => {
      const groupId = parseInt(route.params.id, 10);
      const index = groupList.value.findIndex(group => group.id === groupId);
      if (index !== -1) {
        activeGroup.value = index;
      }
    });

    const selectGroup = (index) => {
      activeGroup.value = index;
    };

    const sendMessage = () => {
      if (newMessage.value.trim() === '' || activeGroup.value === null) return;
      const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      groupList.value[activeGroup.value].messages.push({
        sender: 'me',
        text: newMessage.value.trim(),
        time: currentTime,
      });
      groupList.value[activeGroup.value].lastMessage = newMessage.value.trim();
      newMessage.value = ''; 
    };

    return {
      activeGroup,
      newMessage,
      myAvatar,
      groupList,
      selectGroup,
      sendMessage,
    };
  },
};
</script>