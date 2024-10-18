<template>
<div class="relative bg-white">
    <div class="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8">
      <div class="px-6 pb-24 pt-10 sm:pb-32 lg:col-span-7 lg:px-0 lg:pb-56 lg:pt-48 xl:col-span-6">
        <div class="mx-auto max-w-2xl lg:mx-0">
          <img class="h-11" :src="smuLogo" alt="上海海事大学" />
          <div class="hidden sm:mt-32 sm:flex lg:mt-16">
            <div
              class="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-500 ring-1 ring-gray-900/10 hover:ring-gray-900/20"
            >
              课程知识图谱
              <a href="#" class="whitespace-nowrap font-semibold text-indigo-600"
                ><span class="absolute inset-0" aria-hidden="true" />进入
                <span aria-hidden="true">></span></a
              >
            </div>
          </div>
          </div>
      </div>
    </div>
</div>
  <div class="bg-white">
    <header class="absolute inset-x-0 top-0 z-50">
      <nav class="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
        
        
       
      </nav>
      <Dialog class="lg:hidden" @close="mobileMenuOpen = false" :open="mobileMenuOpen">
        <div class="fixed inset-0 z-50" />
        <DialogPanel class="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div class="flex items-center justify-between">
            <a href="#" class="-m-1.5 p-1.5">
              <span class="sr-only">Your Company</span>
              <img class="h-8 w-auto" src="https://tailwindui.starxg.com/plus/img/logos/mark.svg?color=indigo&shade=600" alt="" />
            </a>
            <button type="button" class="-m-2.5 rounded-md p-2.5 text-gray-700" @click="mobileMenuOpen = false">
              <span class="sr-only">Close menu</span>
              <XMarkIcon class="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div class="mt-6 flow-root">
            <div class="-my-6 divide-y divide-gray-500/10">
              <div class="space-y-2 py-6">
                <a v-for="item in navigation" :key="item.name" :href="item.href" class="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">{{ item.name }}</a>
              </div>
              <div class="py-6">
                <a href="#" class="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">Log in</a>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>

    <div class="relative isolate pt-14">
      <div class="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div class="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" />
      </div>
      <div class="py-24 sm:py-32 lg:pb-40">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <h1 class="text-balance text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">移动通信网络优化技术</h1>
            <p class="mt-6 text-lg leading-8 text-gray-600">《移动通信网络优化技术》课程为优化路测技能的专业课程，通过介绍移动通信的网络架构，网元，网络信令，让学生,能够清楚的掌握网络优化技术的基础理论知识；通过介绍优化软件工具的使用和室内外信号,的采集测试和分析，以及部分优化专项质量的提升，让学生掌握路测人员利用工具正确数据,采集和数据整理的技能要求，为学生掌握优化的高级技能打基础.</p>
            <div class="mt-10 flex items-center justify-center gap-x-6">
              <a href="#" class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">开始学习</a>
              <a href="#" class="text-sm font-semibold leading-6 text-gray-900">讨论区 <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <!--div class="mt-16 flow-root sm:mt-24">
            
            <div class="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
              <img src="https://tailwindui.starxg.com/plus/img/component-images/project-app-screenshot.png" alt="App screenshot" width="2432" height="1442" class="rounded-md shadow-2xl ring-1 ring-gray-900/10" />
            </div>
          </div-->


  

          <div class="px-4 sm:px-6 lg:px-8">
    <div class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-base font-semibold leading-6 text-gray-900"></h1>
        <p class="mt-2 text-sm text-gray-700"></p>
      </div>
      <div class="teaching-calendar">  
    <h1 class="first">教学日历</h1>  
    <div class="page-container">  
       </div>  
    <!-- 其他页面内容 -->  
  </div>  
  
    </div>
    </div>
    
    <div class="mt-8 flow-root">
      <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <table class="min-w-full divide-y divide-gray-300" >
            <thead>
              <tr>
                <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">课程名</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">课程种类</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">开课院系</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">课程安排</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">行政班</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">教师</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">实际人数</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">人数上限</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">学分</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">学时</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">起始周</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">周数</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="person in people" :key="person.email">
                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0">{{ person.name }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.title }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.email }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.role }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.style }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.activity }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.point }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.books }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.place }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.time }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.start }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.week }}</td>
                <td class="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                  <a href="#" class="text-indigo-600 hover:text-indigo-900"
                    ><span class="sr-only">, {{ person.name }}</span></a
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
        </div>
      </div>
      <div class="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
        <div class="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" />
      </div>
    </div>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Dialog, DialogPanel } from '@headlessui/vue'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
const mobileMenuOpen = ref(false)
const people = [
  { name: '移动通信原理与系统', title: '一般课程', email: '电子系', role: '刘锋 周三 教学3A201' ,style:'电信211',activity:'刘锋',point:'45',books:'72',place:'2',time:'32',start:'1',week:'16'},
  { name: '移动通信原理与系统', title: '一般课程', email: '电子系', role: '刘锋 周三 教学3A201' ,style:'电信211',activity:'曾连荪',point:'36',books:'70',place:'2',time:'32',start:'1',week:'16'},
  { name: '移动通信网络优化技术', title: '一般课程', email: '电子系', role: '杨华 周二 教学2A304' ,style:'通信211',activity:'杨华',point:'20',books:'35',place:'2',time:'32',start:'1',week:'16'},
  { name: '移动通信原理与系统', title: '一般课程', email: '电子系', role: '刘锋 周三 教学3A201' ,style:'电信211',activity:'刘锋',point:'45',books:'72',place:'2',time:'32',start:'1',week:'16'},
  { name: '移动通信原理与系统', title: '一般课程', email: '电子系', role: '刘锋 周三 教学3A201' ,style:'电信211',activity:'曾连荪',point:'36',books:'70',place:'2',time:'32',start:'1',week:'16'},
  { name: '移动通信网络优化技术', title: '一般课程', email: '电子系', role: '杨华 周二 教学2A304' ,style:'通信211',activity:'杨华',point:'20',books:'35',place:'2',time:'32',start:'1',week:'16'},

  // More people...
]

</script>

<style scoped>  



.text-center p {  
  text-align: left; /* 确保整段文字左对齐，包括最后一行 */  
}  

.container {  
  width: 80%;  
  margin: 0 auto;  
  padding: 20px;  
}  
  
.introduction {  
  margin-bottom: 20px;  
  padding: 10px;  
  border: 1px solid #ccc;  
  border-radius: 5px;  
  background-color: #f0f0f0;  
}  
  
.introduction textarea {  
  width: 100%;  
  height: 100px;  
  padding: 10px;  
  box-sizing: border-box;  
}  
  
.data-table {  
  width: 100%;  
  border-collapse: collapse;  
  margin-top: 20px;  
}  
  
.data-table th, .data-table td {  
  border: 1px solid #ddd;  
  padding: 8px;  
  text-align: left;  
}  
  
.data-table th {  
  background-color: #f2f2f2;  
}  
.teaching-calendar {  
  width: 80%;  
  margin: 0 auto;  
  font-family: 'Arial', sans-serif; /* 设置字体 */  
  text-align: center; /* 设置标题居中对齐 */ 

}  
  
.first {  
  font-size: 20px; /* 设置标题字体大小 */  
  font-weight: bold; /* 设置标题字体加粗 */  
  padding-right: 35%;  /* 设置标题居中对齐 */ 
 
}  

.title {  
  font-size: 24px; /* 设置标题字体大小 */  
  font-weight: bold; /* 设置标题字体加粗 */  
  text-align: center; /* 设置标题居中对齐 */  
}  
  
.course-details {  
  font-size: 20px; /* 设置课程详情字体大小 */  
  text-align: center; /* 设置课程详情居中对齐 */  
}  
  
.calendar-table {  
  width: 100%;  
  border-collapse: collapse;  
  margin-top: 30px; /* 设置表格上方间距 */  
}  
  
.calendar-table th, .calendar-table td {  
  border: 1px solid #cbe6ed;  
  padding: 10px; /* 设置单元格内边距 */  
  text-align: left;  
}  
  
.calendar-table th {  
  background-color: #cbe6ed; /* 设置表头背景色 */  
  font-weight: bold; /* 设置表头字体加粗 */  
}  
  
.content-header {  
  font-size: 18px; /* 设置教学内容标题字体大小 */  
  font-weight: bold; /* 设置教学内容标题字体加粗 */  
}  
  
.content ul {  
  list-style-type: none; /* 去除列表项前的标记 */  
  padding: 0; /* 去除列表项内边距 */  
}  
  
.content li {  
  margin-bottom: 10px; /* 设置列表项下方间距 */  
  font-size: 20px; /* 设置列表项字体大小 */  
}  
  
/* 图表容器样式（略） */  
/* 如果需要进一步的样式调整，可以在这里添加CSS样式 */  
</style>