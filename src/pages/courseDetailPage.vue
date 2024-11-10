<template>
    <TemplatePage>
        <div class="relative">
            <CourseDetail
                :course-name="course.name"
                :course-image="course.image"
                :course-description="course.description"
                :course-id="courseId"
            ></CourseDetail>
            <Divider></Divider>
            <CourseFeature></CourseFeature>
            <Divider></Divider>
            <ListComponent
                :table-index="tableIndex"
                :contents="contents"
            ></ListComponent>
        </div>
    </TemplatePage>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import TemplatePage from '@/components/Template.vue'
import CourseDetail from '@/components/CourseDetail.vue'
import CourseImage from '@/assets/images/1537506682268839.jpg'
import CourseFeature from '@/components/CourseFeature.vue'
import Divider from '@/components/Divider.vue'
import ListComponent from '@/components/ListComponent.vue'
import { ref } from 'vue'

const route = useRoute()
const courseId = ref(route.params.courseId)

console.log(courseId.value)

const course = ref({
    description:
        '《高级语言程序设计》是一门重要的专业基础课程。本门课程主要介绍程序设计的基本知识、基本语法、基本控制结构、编程方法和常用算法，同时介绍一种高级语言（C++语言)，为其它专业课程奠定程序设计的基础。C++语言又可作为其它专业课程的编程工具。通过本门课程的学习，使学生能够将数学基础理论和专业知识结合，在掌握操作与编程技能的同时,提高其综合分析与解决问题的能力，并用于计算机系统的研发和维护，适应专业人才的培养要求。',
    name: '高级语言程序设计',
    image: CourseImage
})

const tableIndex = ref([
    '周次',
    '课次',
    '教学内容',
    '学时数',
    '教学方式',
    '教学活动',
    '课程思政切入点',
    '参考书目',
    '答疑时间及地点',
    '答疑时数'
])
const contents = ref([
    {
        周次: '第1周',
        课次: '第1次课',
        教学内容: '随机试验',
        学时数: '3',
        教学方式: '线下',
        教学活动: '讲授',
        课程思政切入点: '是',
        参考书目: '《概率论和数理统计（第5版）》',
        答疑时间及地点: '周一12:00',
        答疑时数: '32'
    },
    {
        周次: '第2周',
        课次: '第2次课',
        教学内容: '等可能概型',
        学时数: '3',
        教学方式: '线下',
        教学活动: '讲授',
        课程思政切入点: '是',
        参考书目: '《概率论和数理统计（第5版）》',
        答疑时间及地点: '周一12:00',
        答疑时数: '32'
    },
    {
        周次: '第3周',
        课次: '第3次课',
        教学内容: '条件概率',
        学时数: '3',
        教学方式: '线下',
        教学活动: '讲授',
        课程思政切入点: '是',
        参考书目: '《概率论和数理统计（第5版）》',
        答疑时间及地点: '周一12:00',
        答疑时数: '32'
    },
    {
        周次: '第4周',
        课次: '第4次课',
        教学内容: '随机变量的分布函数',
        学时数: '3',
        教学方式: '线下',
        教学活动: '讲授',
        课程思政切入点: '是',
        参考书目: '《概率论和数理统计（第5版）》',
        答疑时间及地点: '周一12:00',
        答疑时数: '32'
    },
    {
        周次: '第5周',
        课次: '第5次课',
        教学内容: '连续型随机变量',
        学时数: '3',
        教学方式: '线下',
        教学活动: '讲授',
        课程思政切入点: '是',
        参考书目: '《概率论和数理统计（第5版）》',
        答疑时间及地点: '周一12:00',
        答疑时数: '32'
    }
    // More people...
])
</script>
