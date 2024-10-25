<template>
  <TemplatePage>
    <h1 style="margin-top: -25px;"><strong>知识点掌握进度:</strong></h1>
    <TransitionRoot as="template" :show="open">
     <Dialog class="relative z-10" @close="open = false">
      <div class="fixed inset-0" />
      <div class="fixed inset-0 overflow-hidden">
        <div class="absolute inset-0 overflow-hidden">
          <div class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <TransitionChild as="template" enter="transform transition ease-in-out duration-500 sm:duration-700" enter-from="translate-x-full" enter-to="translate-x-0" leave="transform transition ease-in-out duration-500 sm:duration-700" leave-from="translate-x-0" leave-to="translate-x-full">
              <DialogPanel class="pointer-events-auto w-screen max-w-sm pt-16">
                <div class="flex h-full flex-col overflow-y-scroll bg-white py-6 shadow-xl">
                  <div class="px-4 sm:px-6">
                    <div class="flex items-start justify-between">
                      <DialogTitle class="text-base font-semibold leading-6 text-gray-900">知识点名</DialogTitle>
                      <div class="ml-3 flex h-7 items-center">
                        <button type="button" class="relative rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2" @click="open = false">
                          <span class="absolute -inset-2.5" />
                          <span class="sr-only">Close panel</span>
                          <XMarkIcon class="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                 <div class="relative mt-5 flex-1 sm:px-6">
                  <div class="pie-container">  
                   <Pie :data="pieData1" :options="pieOptions1" />  
                   <Pie :data="pieData2" :options="pieOptions2" />  
                 </div> 
                 <hr>

                 <h2 style="margin-top: -14px;">思政点:</h2>
                 <div id="app" style="display: flex; align-items: center; justify-content: space-between; margin-top: -14px; padding: 0 10px;"> 
                  <span>text</span>  
                  <div style="display: flex; gap: 10px;"> 
                   <button type="button" id="yes" :class="['rounded-full','px-4','py-1.5','text-sm','font-semibold','text-black','border','shadow-sm',  
                   { 'bg-emerald-400': isActiveYes }]" @click="toggleYes">是</button>  
                   <button type="button" id="no" :class="['rounded-full','px-4','py-1.5','text-sm','font-semibold','text-black','border','shadow-sm',  
                   { 'bg-red-500': isActiveNo }]" @click="toggleNo">否</button>  
                  </div>  
                 </div>

                 <h2 style="margin-top: -4px;margin-bottom: 10px;">难度：</h2> 
                 <div class="text-center flex flex-wrap gap-2">  
                  <div v-for="(item, index) in stats" :key="item.name" class="w-full sm:w-auto flex flex-col items-center justify-center overflow-hidden rounded-lg bg-white px-8 py-2 shadow mb-2">  
                   <div class="text-sm font-medium text-gray-500">{{ item.name }}</div>  
                   <div class="text-lg font-semibold text-gray-900 mt-1">{{ item.stat }}</div>  
                   </div>  
                 </div>

                 <h2 style="margin-top: -10px;">实践点:</h2>
                 <div style="height: 60px;"></div>
                 <hr>
                 <div class="flex justify-center items-center" style="margin-top: -24px;;">
                   <button type="button" class="rounded-lg bg-emerald-400 px-6 py-2 text-lg font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" @click="goTolearningCenter" >知识点学习中心</button>
                 </div>
              </div>
             </div>
            </DialogPanel>
          </TransitionChild>
        </div>
       </div>
      </div>
    </Dialog>
   </TransitionRoot>
   <div>
    test：<br>
    <button @click="getData">获取node数据</button><br>
    <button @click="postData">新建node数据</button><br>
    <button @click="getEdgeData">获取edge数据</button><br>
    <button @click="postEdgeData">新建edge数据</button>
  </div>
  </TemplatePage>
</template>

<style scoped>  
.pie-container {  
    width: 160px;  
    height: 200px;  
    display: flex;  
    justify-content: space-between; 
}  
</style>

<script setup lang="ts">  
  import TemplatePage from './templatePage.vue'; 
  import { ref } from 'vue';  
  import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
  import { XMarkIcon } from '@heroicons/vue/24/outline'
  import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';  
  import { Pie } from 'vue-chartjs'; 
  import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/20/solid' 
  
  ChartJS.register(ArcElement, Tooltip, Legend, Title);  

  const open = ref(true)

  const convertDataToPercentageValues = (dataArray: number[]) => {  
    return dataArray.map(value => value); 
  };  

  const pieData1 = ref({  
    labels: ['已完成', '待完成'],  
    datasets: [  
      {  
        backgroundColor: ['rgb(144, 238, 170)', 'rgb(135,206,250)'],  
        data: convertDataToPercentageValues([0.3, 0.7])   
      }  
    ]  
  });  
    
  const pieData2 = ref({  
    labels: ['已完成', '待完成'],  
    datasets: [  
      {  
        backgroundColor: ['rgb(144, 238, 170)', 'rgb(135,206,250)'],  
        data: convertDataToPercentageValues([0.4, 0.6]) 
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
          size: 14,  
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
          size: 14,  
          weight: 500  
        },  
        color: 'black'  
      }  
    }  
  }); 

  const stats = [
  { name: '入门', stat: '较易' },
  { name: '掌握', stat: '容易' },
  { name: '精通', stat: '较难' },
]
</script> 

<script lang="ts">
import { defineComponent } from 'vue';
import { fetchData, sendData, sendEdgeData } from '../router/knowledgeGraph'; // 导入 API 文件
import {fetchEdgeData } from '../router/knowledgeGraph';

export default defineComponent({
  name: 'knowledgeGraph', // 组件名称
  data() {
    return {
      isActiveYes: false,
      isActiveNo: false
    };
  },
  methods: {
    // 获取node数据的方法
    async getData() {
      try {
        const response = await fetchData();
        console.log('GET Response:', response.data);
      } catch (error) {
        console.error('GET Error:', error);
      }
    },
    // 获取edgeData
    async getEdgeData() {
      try {
        const response = await fetchEdgeData();
        console.log('GET Response:', response.data);
      } catch (error) {
        console.error('GET Error:', error);
      }
    },
    // 发送node数据的方法
    async postData() {
      try {
        const response = await sendData();
        console.log('POST Response:', response.data);
      } catch (error) {
        console.error('POST Error:', error);
      }
    },
    // 发送edge数据的方法
    async postEdgeData() {
      try {
        const response = await sendEdgeData();
        console.log('POST Response:', response.data);
      } catch (error) {
        console.error('POST Error:', error);
      }
    },

    // 跳转到学习中心的方法
    goTolearningCenter() {
      this.$router.push({ name: 'learningCenter' });
    },
    // 切换 isActiveYes 的状态
    toggleYes() {
      this.isActiveNo = false;
      this.isActiveYes = !this.isActiveYes;
    },
    // 切换 isActiveNo 的状态
    toggleNo() {
      this.isActiveYes = false;
      this.isActiveNo = !this.isActiveNo;
    }
  }
});
</script>


