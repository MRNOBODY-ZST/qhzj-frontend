<template>
  <TemplatePage>
    <div className="mx-auto max-w-2xl text-center">
      <h3 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">章节目录</h3>
    </div>

    <TaskListComponent> </TaskListComponent>
  </TemplatePage>
</template>

<script setup lang="ts">
import TemplatePage from './templatePage.vue'
import TaskListComponent from './taskListComponent.vue'
</script>
