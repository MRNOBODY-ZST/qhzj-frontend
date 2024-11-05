<template>

  <div>
   <CourseComponent :course="course" />
 </div>

 <div class="relative bg-white">
   <div class="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8" style="margin-top: -150px;">
     <div class="px-6 pb-24 pt-10 sm:pb-32 lg:col-span-7 lg:px-0 lg:pb-48 lg:pt-40 xl:col-span-6">
       <div class="mx-auto max-w-lg lg:mx-0">
         <img class="h-11" :src="smuLogo" alt="上海海事大学" />
         <div class="hidden sm:mt-32 sm:flex lg:mt-16">
           <div class="relative rounded-full px-5 py-3 text-lg leading-6 text-gray-500 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
             课程知识图谱
             <a href="#" class="whitespace-nowrap font-semibold text-indigo-600">
               <span class="absolute inset-0" aria-hidden="true" />进入<span aria-hidden="true">></span></a>
           </div>
         </div>
         <h1 class="mt-24 text-pretty text-5xl font-semibold tracking-tight text-gray-900 sm:mt-10 sm:text-7xl">移动通信网络优化技术</h1>
         <p class="mt-8 text-pretty text-lg font-medium text-gray-500 sm:text-xl/8">《移动通信网络优化技术》课程为优化路测技能的专业课程，通过介绍移动通信的网络架构，网元，网络信令，让学生,能够清楚的掌握网络优化技术的基础理论知识；通过介绍优化软件工具的使用和室内外信号,的采集测试和分析，以及部分优化专项质量的提升，让学生掌握路测人员利用工具正确数据,采集和数据整理的技能要求，为学生掌握优化的高级技能打基础</p>
         <div class="mt-10 flex items-center gap-x-6">
           <a href="#" class="rounded-md bg-indigo-600 px-4 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">开始学习</a>
           <a href="#" class="text-lg px-4 py-3 font-semibold leading-6 text-gray-900">讨论区<span aria-hidden="true">→</span></a>
         </div>
       </div>
     </div>
     <div class="relative lg:col-span-5 lg:-mr-8 xl:inset-0 xl:left-1/1 xl:mr-0  xl:mr-0 pt-2 mt-40 ">
       <img class="aspect-[3/2] w-full bg-gray-50   lg:inset-10px lg:aspect-auto lg:h-100" :src="image"  alt="Course Image" />
     </div>
   </div>
 </div>

 <div class="relative" style="margin-top: -150px;">
   <div class="absolute inset-0 flex items-center" aria-hidden="true">
     <div class="w-full border-t border-gray-500" />
   </div>
 </div>
 <div class="relative mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10">
   <div>
     <div class="sm:flex sm:items-center">
       <div class="sm:flex-auto">
         <h1 class="font-semibold leading-6 text-gray-900" style="font-size: 30px;">教学日历</h1>
       </div>
     </div>

     <div class="mt-8 flow-root border border-gray-300 rounded-md pl-5 pr-5" style="width: 1250px;  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); ">
     <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
       <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
         <table class="min-w-full divide-y divide-gray-500">
           <thead>
             <tr>
               <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-lg font-semibold text-gray-900 sm:pl-0">周次</th>
               <th scope="col" class="px-6 py-3.5 text-left text-lg font-semibold text-gray-900">课次</th>
               <th scope="col" class="px-3 py-3.5 text-left text-lg font-semibold text-gray-900">教学内容</th>
               <th scope="col" class="px-3 py-3.5 text-left text-lg font-semibold text-gray-900">学时数</th>
               <th scope="col" class="px-3 py-3.5 text-left text-lg font-semibold text-gray-900">教学方式</th>
               <th scope="col" class="px-3 py-3.5 text-left text-lg font-semibold text-gray-900">教学活动</th>
               <th scope="col" class="px-3 py-3.5 text-left text-lg font-semibold text-gray-900">课程思政切入点(是/否)</th>
               <th scope="col" class="px-3 py-3.5 text-left text-lg font-semibold text-gray-900">必修书籍</th>
               <th scope="col" class="px-3 py-3.5 text-left text-lg font-semibold text-gray-900">答疑时间</th>
             <th scope="col" class="px-3 py-3.5 text-left text-lg font-semibold text-gray-900">答疑时数</th>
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
               <td class="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                 <a href="#" class="text-indigo-600 hover:text-indigo-900"
                   ><span class="sr-only">, {{ person.name }}</span></a>
               </td>
             </tr>
           </tbody>
         </table>
       </div>
     </div>
   </div>
   </div>
 </div>

 <div class="relative mt-10">
   <div class="absolute inset-0 flex items-center" aria-hidden="true">
     <div class="w-full border-t border-gray-500" />
   </div>
 </div>
 
 <div class="mx-auto max-w-7xl sm:px-6 lg:px-8 mt-16">
   <div>
     <div class="sm:flex sm:items-center">
       <div class="sm:flex-auto">
         <h1 class="font-semibold leading-6 text-gray-900 " style="font-size: 30px">课程资源集</h1>
         
         <div class="mt-10 flex items-center gap-x-6">
           <a
             href="#"
             class="rounded-md bg-indigo-600 px-4 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
             >点击跳转云盘</a>
         </div>
       </div>
     </div>
   </div>
 </div>
</template>

<script setup lang="ts">
import smuLogo from '@/assets/icons/smulogo.svg';
import image from '@/assets/image/OIP-C.jfif';
import { ref, onMounted } from 'vue';
import axios, { type AxiosRequestConfig } from 'axios';
import FormData from 'form-data';

const loading = ref(true);
const error = ref<string | null>(null);
const courseData = ref<any | null>(null);

const fetchCourseData = async () => {
  const data = new FormData();
  data.append('id', '1848483086508179458');

  const config: AxiosRequestConfig = {
    method: 'get', // 根据实际情况调整为 'post' 如果需要
    url: '/api/course',
    headers: {
      'user': 'Apifox/1.0.0 (https://apifox.com)',
    },
    // data: data, // 仅在使用 POST 方法时需要
  };

  try {
    const response = await axios(config);
    courseData.value = response.data;
  // } catch (err) {
  //   error.value = '请求失败：' + (err.message || err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchCourseData();
});

interface Course {
  courseName: string;
  courseDescription: string;
  courseImage: string;
}

interface Props {
  course: Course;
}

const props = withDefaults(defineProps<Props>(), {
  course: () => ({
    courseName: '移动通信网络优化技术',
    courseDescription: '《移动通信网络优化技术》课程为优化路测技能的专业课程，通过介绍移动通信的网络架构，网元，网络信令，让学生能够清楚的掌握网络优化技术的基础理论知识；...',
    courseImage: '', // 替换为实际路径
  })
});

const people = [
  { name: '第1周', title: '第1次课', email: '随机试验', role: '3', style: '线下', activity: '讲授', point: '是', books: '《概率论和数理统计（第5版）', place: '周一12:00', time: '32' },
  { name: '第2周', title: '第2次课', email: '等可能概型', role: '3', style: '线下', activity: '讲授', point: '是', books: '《概率论和数理统计（第5版）', place: '周一12:00', time: '32' },
  { name: '第3周', title: '第3次课', email: '条件概率', role: '3', style: '线下', activity: '讲授', point: '是', books: '《概率论和数理统计（第5版）', place: '周一12:00', time: '32' },
  { name: '第4周', title: '第4次课', email: '随机变量的分布函数', role: '3', style: '线下', activity: '讲授', point: '是', books: '《概率论和数理统计（第5版）', place: '周一12:00', time: '32' },
  { name: '第5周', title: '第5次课', email: '连续型随机变量', role: '3', style: '线下', activity: '讲授', point: '是', books: '《概率论和数理统计（第5版）', place: '周一12:00', time: '32' },
  // More people...
];
</script>
