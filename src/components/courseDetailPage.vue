<template>
    <TemplatePage>
        <CourseDetailComponent :id = 1 :course-description="课程概述" :course-name="课程名称">

        </CourseDetailComponent>
    </TemplatePage>
</template>

<script setup lang="ts">
import TemplatePage from '@/components/templatePage.vue';
import CourseDetailComponent from '@/components/courseDetailComponent.vue';
</script>