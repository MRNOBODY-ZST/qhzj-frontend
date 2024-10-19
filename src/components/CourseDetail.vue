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
              >开始学习</a
            >
            <a href="#" class="text-sm font-semibold leading-6 text-gray-900"
              >讨论区 <span aria-hidden="true">→</span></a
            >
          </div>
        </div>
      </div>
      <div class="relative lg:col-span-5 lg:-mr-8 xl:absolute xl:inset-0 xl:left-1/2 xl:mr-0">
        <img
          class="aspect-[3/2] w-full bg-gray-50 object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          :src="course.courseImage"
          alt="Course Image"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import smuLogo from '@/assets/icons/smulogo.svg'

interface Course {
  courseName: string
  courseDescription: string
  courseImage: string
}

interface Props {
  course?: Course
}

const props = withDefaults(defineProps<Props>(), {
  course: () => ({
    courseName: '高级程序语言基础',
    courseDescription:
      '《高级语言程序设计》是一门重要的专业基础课程。本门课程主要介绍程序设计的基本知识、基本语法、基本控制结构、编程方法和常用算法，同时介绍一种高级语言（C++语言)，为其它专业课程奠定程序设计的基础。C++语言又可作为其它专业课程的编程工具。通过本门课程的学习，使学生能够将数学基础理论和专业知识结合，在掌握操作与编程技能的同时,提高其综合分析与解决问题的能力，并用于计算机系统的研发和维护，适应专业人才的培养要求。',
    courseImage: ''
  })
})
</script>
