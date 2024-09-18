<template>
  <TemplatePage>
    <div class="absolute inset-0 flex">
      <div ref="visNetwork" class=""></div>
    </div>
  </TemplatePage>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { DataSet, Network, type Node, type Edge } from 'vis-network/standalone'
import TemplatePage from '@/components/templatePage.vue'

const visNetwork = ref<HTMLElement | null>(null)
let network: Network | null = null

onMounted(() => {
  if (!visNetwork.value) return

  const nodes = new DataSet<Node>([
    { id: 1, label: 'Node 1' },
    { id: 2, label: 'Node 2' },
    { id: 3, label: 'Node 3' },
    { id: 4, label: 'Node 4' },
    { id: 5, label: 'Node 5' }
  ])

  const edges = new DataSet<Edge>([
    { id: '1-3', from: 1, to: 3 },
    { id: '1-2', from: 1, to: 2 },
    { id: '2-4', from: 2, to: 4 },
    { id: '2-5', from: 2, to: 5 },
    { id: '3-3', from: 3, to: 3 }
  ])

  const data = {
    nodes: nodes,
    edges: edges
  }

  const options = {
    autoResize: true,
    height: '100%',
    width: '100%',
  }

  network = new Network(visNetwork.value, data, options)

  window.addEventListener('resize', resizeNetwork)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeNetwork)
  if (network) {
    network.destroy()
    network = null
  }
})

const resizeNetwork = () => {
  if (network) {
    network.fit()
  }
}
</script>