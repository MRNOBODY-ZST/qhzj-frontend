<template>  
    <TemplatePage>  
      <div class="header">  
        <span>{{ courseName }}</span>  
        <span class="vertical-divider"></span> <!-- 垂直分割线 -->
        <span>{{ knowledgePointName }}</span>  
      </div>  
      <div class="pie-container">  
        <Pie :data="pieData1" :options="pieOptions1" />  
        <Pie :data="pieData2" :options="pieOptions2" />  
      </div> 
      <br>
      <h2><strong>知识点概述</strong></h2> 
      <div class="mt-4">  
        <VditorEditor />  
      </div> 
      <br>
      <h2><strong>知识点资源</strong></h2>
      <div>
       <div class="sm:hidden">
         <label for="tabs" class="sr-only">Select a tab</label>
         <select id="tabs" name="tabs" class="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm">
          <option v-for="tab in tabs" :key="tab.name" :selected="tab.current">{{ tab.name }}</option>
         </select>
       </div>
       <div class="hidden sm:block">
        <div class="border-b border-gray-200">
         <nav class="-mb-px flex space-x-8" aria-label="Tabs">
          <a v-for="tab in tabs" :key="tab.name" :href="tab.href" :class="[tab.current ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700', 'whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium']" :aria-current="tab.current ? 'page' : undefined">{{ tab.name }}</a>
         </nav>
        </div>
       </div>
      </div>
      <div class="knowledgeResource"></div>
      <!-- 讨论区 -->
      <div class="discussion">
        <div class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
          <div class="mx-auto max-w-4xl divide-y divide-gray-900/10">
            <span style="font-size: large; margin-bottom: -10px;"><strong>讨论区</strong></span>
            <div class="searchbox">
              <input type="text" id="searchInput" placeholder="writing your questions">
              <button type="button" id="searchBtn">搜索</button>
            </div>
        <div class="mt-7"></div>
          <ul role="list" class="divide-y divide-gray-100">
            <li v-for="discussion in discussions" :key="discussion.id" class="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 sm:flex-nowrap">
            <div>
              <p class="text-sm font-semibold leading-6 text-gray-900">
                <a :href="discussion.href" class="hover:underline">{{ discussion.title }}</a>
              </p>
            <div class="mt-1 flex items-center gap-x-2 text-xs leading-5 text-gray-500">
              <p>
                <a :href="discussion.author.href" class="hover:underline">{{ discussion.author.name }}</a>
              </p>
              <svg viewBox="0 0 2 2" class="h-0.5 w-0.5 fill-current">
                <circle cx="1" cy="1" r="1" />
              </svg>
              <p>
                <time :datetime="discussion.dateTime">{{ discussion.date }}</time>
              </p>
            </div>
            </div>
            <dl class="flex w-full flex-none justify-between gap-x-8 sm:w-auto">
              <div class="flex -space-x-0.5">
                <dt class="sr-only">Commenters</dt>
                 <dd v-for="commenter in discussion.commenters" :key="commenter.id">
                  <img class="h-6 w-6 rounded-full bg-gray-50 ring-2 ring-white" :src="commenter.imageUrl" :alt="commenter.name" />
                 </dd>
               </div>
                <div class="flex w-16 gap-x-2.5">
                <dt>
            <span class="sr-only">Total comments</span>
            <CheckCircleIcon v-if="discussion.status === 'resolved'" class="h-6 w-6 text-gray-400" aria-hidden="true" />
            <ChatBubbleLeftIcon v-else class="h-6 w-6 text-gray-400" aria-hidden="true" />
                </dt>
                 <dd class="text-sm leading-6 text-gray-900">{{ discussion.totalComments }}</dd>
                </div>
            </dl>
           </li>
         </ul>
      </div>
          <div class="turnpage">
          <span class="isolate inline-flex rounded-md shadow-sm">
            <button type="button" class="relative inline-flex items-center rounded-l-md bg-white px-1.5 py-1.5 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10">
                <span class="sr-only">Previous</span>
                <ChevronLeftIcon class="h-4 w-5" aria-hidden="true" />
            </button>
            <button type="button" class="relative -ml-px inline-flex items-center rounded-r-md bg-white px-1.5 py-1.5 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10">
                  <span class="sr-only">Next</span>
            <ChevronRightIcon class="h-4 w-5" aria-hidden="true" />
            </button>
          </span>
          </div>
        </div>
      </div>
      <!-- <div>
       <pre>{{ learningCenterData }}</pre>
      </div> -->
      <!-- <button @click="sendData">添加数据</button>
        <pre>{{ sendlearningCenterData }}</pre> -->
    </TemplatePage>  
  </template>  
    
  <style scoped>  
  .header {  
    position: relative;  
    top: 0;  
    left: 0; 
    margin-bottom: 20px; 
    font-size: larger;  
    font-weight: bold;  
    color: black;  
  }  
  .vertical-divider {  
    border-left: 2px solid gray; 
    height: 100px; 
    margin: 10px 10px; 
  }  
  .pie-container {  
    width: 250px;  
    height: 250px;  
    display: flex;  
    justify-content: space-between;  
    margin-left: 100px;  
    gap: 150px;  
  }  
  .knowledgeResource {
    width: 600px;
    height: 300px;
  }
  .discussion{
    width: 880px;
    margin-top: -150px;
    margin-left: -28px;
  }
  #searchInput {
  width: 200px;
  height: 30px;
  border: 1px solid #746d6d;
  border-radius: 10px 0 0 10px;
 }
#searchBtn {
  height: 30px;
  padding: 5px 10px;
  line-height: 12px;
  border-radius: 0 10px 10px 0;
  background-color: #357ae8;
  color: #fff;
  cursor: pointer;
 }
.searchbox {
  display: flex; 
  float: right;
  margin-top: 25px;         
 }
.turnpage {
  margin-top: -5px;
 }
  </style>  
    
  <script setup lang="ts">  
  import { ref, onMounted } from 'vue';  
  import TemplatePage from './templatePage.vue';  
  import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';  
  import { Pie } from 'vue-chartjs'; 
  import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/20/solid' 
  import { ChatBubbleLeftIcon, CheckCircleIcon } from '@heroicons/vue/24/outline'
  import { fetchLearningCenterData } from '../router/learningCenter';
    
  ChartJS.register(ArcElement, Tooltip, Legend, Title);  
    
  const learningCenterData = ref(null);

  // 在组件加载时自动调用API
  const loadData = async () => {
    try {
      learningCenterData.value = await fetchLearningCenterData(123); // 传入ID
    } catch (error) {
      console.error('加载数据失败:', error);
    }
  };
  // 使用 onMounted 生命周期钩子
  onMounted(() => {
    loadData(); // 自动加载数据
  });

  const courseName = ref('课程名');  
  const knowledgePointName = ref('知识点名');

  const convertDataToPercentageValues = (dataArray: number[]) => {  
    return dataArray.map(value => value); 
  };  

  const pieData1 = ref({  
    labels: ['已完成', '待完成'],  
    datasets: [  
      {  
        backgroundColor: ['rgb(144, 238, 170)', 'rgb(135,206,250)'],  
        data: convertDataToPercentageValues([0.4, 0.6])   
      }  
    ]  
  });  
    
  const pieData2 = ref({  
    labels: ['已完成', '待完成'],  
    datasets: [  
      {  
        backgroundColor: ['rgb(144, 238, 170)', 'rgb(135,206,250)'],  
        data: convertDataToPercentageValues([0.2, 0.8]) 
      }  
    ]  
  });  
    
  const pieOptions1 = ref({  
    responsive: true,  
    maintainAspectRatio: false,  
    plugins: {  
      title: {  
        display: true,  
        text: '个人进度',  
        font: {  
          size: 16,  
          weight: 500  
        },  
        color: 'black'  
      }  
    }  
  });  
    
  const pieOptions2 = ref({  
    responsive: true,  
    maintainAspectRatio: false,  
    plugins: {  
      title: {  
        display: true,  
        text: '班级进度',  
        font: {  
          size: 16,  
          weight: 500  
        },  
        color: 'black'  
      }  
    }  
  }); 

  const tabs = [
  { name: '习题集', href: '#', current: true },
  { name: '学习资料', href: '#', current: false },
  { name: '仿真平台', href: '#', current: false },
  { name: '其它', href: '#', current: false },
 ]

  const discussions = [
  {
    id: 1,
    title: 'Atque perspiciatis et et aut ut porro voluptatem blanditiis?',
    href: '#',
    author: { name: 'Leslie Alexander', href: '#' },
    date: '2d ago',
    dateTime: '2023-01-23T22:34Z',
    status: 'active',
    totalComments: 24,
    commenters: [
      {
        id: 12,
        name: 'Emma Dorsey',
        imageUrl:
          'https://images.unsplash.com/photo-1505840717430-882ce147ef2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 6,
        name: 'Tom Cook',
        imageUrl:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 4,
        name: 'Lindsay Walton',
        imageUrl:
          'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 16,
        name: 'Benjamin Russel',
        imageUrl:
          'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 23,
        name: 'Hector Gibbons',
        imageUrl:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
    ],
  },
  {
    id: 2,
    title: 'Et ratione distinctio nesciunt recusandae vel ab?',
    href: '#',
    author: { name: 'Michael Foster', href: '#' },
    date: '2d ago',
    dateTime: '2023-01-23T19:20Z',
    status: 'active',
    totalComments: 6,
    commenters: [
      {
        id: 13,
        name: 'Alicia Bell',
        imageUrl:
          'https://images.unsplash.com/photo-1509783236416-c9ad59bae472?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 16,
        name: 'Benjamin Russel',
        imageUrl:
          'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 3,
        name: 'Dries Vincent',
        imageUrl:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
    ],
  },
  {
    id: 3,
    title: 'Blanditiis perferendis fugiat optio dolor minus ut?',
    href: '#',
    author: { name: 'Dries Vincent', href: '#' },
    date: '3d ago',
    dateTime: '2023-01-22T12:59Z',
    status: 'resolved',
    totalComments: 22,
    commenters: [
      {
        id: 19,
        name: 'Lawrence Hunter',
        imageUrl:
          'https://images.unsplash.com/photo-1513910367299-bce8d8a0ebf6?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 21,
        name: 'Angela Fisher',
        imageUrl:
          'https://images.unsplash.com/photo-1501031170107-cfd33f0cbdcc?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 14,
        name: 'Jenny Wilson',
        imageUrl:
          'https://images.unsplash.com/photo-1507101105822-7472b28e22ac?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 16,
        name: 'Benjamin Russel',
        imageUrl:
          'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
    ],
  },
  {
    id: 4,
    title: 'Voluptatum ducimus voluptatem qui in eum quasi consequatur vel?',
    href: '#',
    author: { name: 'Lindsay Walton', href: '#' },
    date: '5d ago',
    dateTime: '2023-01-20T10:04Z',
    status: 'resolved',
    totalComments: 8,
    commenters: [
      {
        id: 10,
        name: 'Emily Selman',
        imageUrl:
          'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 11,
        name: 'Kristin Watson',
        imageUrl:
          'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
    ],
  },
  {
    id: 5,
    title: 'Perferendis cum qui inventore ut excepturi nostrum occaecati?',
    href: '#',
    author: { name: 'Courtney Henry', href: '#' },
    date: '5d ago',
    dateTime: '2023-01-20T20:12Z',
    status: 'active',
    totalComments: 15,
    commenters: [
      {
        id: 11,
        name: 'Kristin Watson',
        imageUrl:
          'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 6,
        name: 'Tom Cook',
        imageUrl:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 10,
        name: 'Emily Selman',
        imageUrl:
          'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      {
        id: 16,
        name: 'Benjamin Russel',
        imageUrl:
          'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
    ],
  },
]
  </script>

  <script lang="ts">  
  import { defineComponent } from 'vue'  
  import VditorEditor from './vditorComponent.vue' 
  export default defineComponent({  
    name: 'ParentComponent',  
    components: {  
      VditorEditor  
    }  
  })  
  </script>  


