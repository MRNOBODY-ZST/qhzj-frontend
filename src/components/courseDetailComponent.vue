<template>
  <div class="relative bg-white">
    <div class="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8">
      <div class="px-6 pb-10 pt-10 sm:pb-10 lg:col-span-4 lg:px-0 lg:pb-20 lg:pt-1 xl:col-span-6">
        <div class="mx-auto max-w-20xl lg:mx-0">
          <img class="h-11" :src="smuLogo" alt="上海海事大学" />
          <div class="hidden sm:mt-32 sm:flex lg:mt-16">
            <div
              class="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-500 ring-1 ring-gray-900/10 hover:ring-gray-900/20"
            >
              课程知识图谱
              <a href="#" class="whitespace-nowrap font-semibold text-indigo-600"
                ><span class="absolute inset-0" aria-hidden="true" />进入
                <span aria-hidden="true">></span></a>
            </div>
          </div>
          <h1 class="mt-24 text-4xl font-bold tracking-tight text-gray-900 sm:mt-10 sm:text-6xl">
            {{ course.courseName }}
          </h1>
          <p class="mt-6 text-lg leading-8 text-gray-600">
            {{ course.courseDescription }}
          </p>
          <div class="mt-10 flex items-center gap-x-6">
            <a
              href="#"
              class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >开始学习</a>
            <a href="#" class="text-sm font-semibold leading-6 text-gray-900"
              >讨论区 <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>

      <div class="relative lg:col-span-5 lg:-mr-1  xl:inset-0 xl:left-1/4 xl:mr-0 pt-10">
        <img
          class="aspect-[1/1] w-full bg-gray-50   lg:inset-10px lg:aspect-1/1 lg:h-100"
          :src="image"
          alt="Course Image"/>
      </div>

    </div>
  </div>

  <div class="relative">
    <div class="absolute inset-0 flex items-center" aria-hidden="true" mt->
      <div class="w-full border-t border-gray-500" />
    </div>
  </div>


  <div class="mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10">
    <div>
      <div class="sm:flex sm:items-center">
        <div class="sm:flex-auto">
          <h1 class="text-base font-semibold leading-6 text-gray-900">教学日历</h1>
        </div>
      </div>

     

      <div class="mt-8 flow-root">
      <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <table class="min-w-full divide-y divide-gray-500">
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
          <h1 class="text-base font-semibold leading-6 text-gray-900">课程资源集</h1>
          
          <div
              class="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-8 ring-1 ring-gray-900/10 hover:ring-gray-900/20 mt-4"
            >
              点击跳转云盘
              <a href="#" class="whitespace-nowrap font-semibold text-indigo-600"
                ><span class="absolute inset-0" aria-hidden="true" />进入
                <span aria-hidden="true">></span></a>
            </div>
        </div>

      </div>
    </div>
  </div>

  
 
</template>

<script setup lang="ts">
import smuLogo from '@/assets/icons/smulogo.svg'
import image from '@/assets/image/OIP-C.jfif'

interface Course {
  courseName: string
  courseDescription: string
  courseImage: string
}

interface Props {
  course: Course
}

const props = withDefaults(defineProps<Props>(), {
  course: () => ({
    courseName: '高级程序语言基础',
    courseDescription:
      '《高级语言程序设计》是一门重要的专业基础课程。本门课程主要介绍程序设计的基本知识、基本语法、基本控制结构、编程方法和常用算法，同时介绍一种高级语言（C++语言)，为其它专业课程奠定程序设计的基础。C++语言又可作为其它专业课程的编程工具。通过本门课程的学习，使学生能够将数学基础理论和专业知识结合，在掌握操作与编程技能的同时,提高其综合分析与解决问题的能力，并用于计算机系统的研发和维护，适应专业人才的培养要求。',
    courseImage: ''
  })
})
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
