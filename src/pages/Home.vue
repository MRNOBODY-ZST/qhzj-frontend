<template>
  <TemplatePage>
    <Status
      :average-score="100"
      :homework-percentage="0.95"
      :exam-percentage="0.98"
      :date-range="7"
    ></Status>
  </TemplatePage>
</template>

<script setup lang="ts">
import TemplatePage from '@/components/Template.vue'
import Status from '@/components/Status.vue'
</script>
