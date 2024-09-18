<template>
  <TemplatePage>
    <CourseDetailComponent :course="course"> </CourseDetailComponent>
  </TemplatePage>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

import TemplatePage from '@/components/templatePage.vue'
import CourseDetailComponent from '@/components/courseDetailComponent.vue'
import { ref } from 'vue'

const route = useRoute()
const courseId = ref(route.params.courseId)

console.log(courseId.value)

var course = ref({
  courseDescription:
    '《高级语言程序设计》是一门重要的专业基础课程。本门课程主要介绍程序设计的基本知识、基本语法、基本控制结构、编程方法和常用算法，同时介绍一种高级语言（C++语言)，为其它专业课程奠定程序设计的基础。C++语言又可作为其它专业课程的编程工具。通过本门课程的学习，使学生能够将数学基础理论和专业知识结合，在掌握操作与编程技能的同时,提高其综合分析与解决问题的能力，并用于计算机系统的研发和维护，适应专业人才的培养要求。',
  courseName: '高级语言程序设计',
  courseImage: ''
})
</script>
