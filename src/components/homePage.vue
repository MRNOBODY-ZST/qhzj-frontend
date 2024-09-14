<template>
  <TemplatePage>
    <StatusComponent
      :average-score="100"
      :homework-percentage="0.95"
      :exam-percentage="0.98"
      :date-range="7"
    ></StatusComponent>
  </TemplatePage>
</template>

<script setup lang="ts">
import TemplatePage from '@/components/templatePage.vue'
import StatusComponent from '@/components/statusComponent.vue'
</script>
