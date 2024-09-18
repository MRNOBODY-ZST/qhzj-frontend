<template>
  <TemplatePage>
    <div id="vis-network"></div>
  </TemplatePage>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TemplatePage from './templatePage.vue'
import { Network, DataSet } from 'vis-network'

const nodes = ref([
  { id: 1, label: 'Node 1' },
  { id: 2, label: 'Node 2' },
  { id: 3, label: 'Node 3' }
])

const edges = ref([
  { from: 1, to: 2 },
  { from: 1, to: 3 }
])
</script>
