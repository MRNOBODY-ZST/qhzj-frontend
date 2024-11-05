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
    '《移动通信网络优化技术》课程为优化路测技能的专业课程，通过介绍移动通信的网,络架构（architecture），网元（networkelement），网络信令（networksignaling），让学生,能够清楚的掌握网络优化技术的基础理论知识；通过介绍优化软件工具的使用和室内外信号,的采集测试和分析，以及部分优化专项质量的提升，让学生掌握路测人员利用工具正确数据,采集和数据整理的技能要求，为学生掌握优化的高级技能打基础',
  courseName: '移动通信网络优化技术',
  courseImage: ''
})
</script>
