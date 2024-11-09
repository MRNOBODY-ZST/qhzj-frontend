<template>
  <Template>
    <FileDetail v-if="file" :file="file"> </FileDetail>
  </Template>
</template>

<script setup lang="ts">
import Template from '@/components/Template.vue'
import FileDetail from '@/components/FileDetail.vue'
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useUserStore } from '@/stores/userStore'
import { useRoute } from 'vue-router'
import { type File } from '@/components/FileDetail.vue'

const route = useRoute()
const userStore = useUserStore()

const file = ref<File | null>(null)

console.log(route.params.fileId)

const fetchFile = async () => {
  try {
    const response = await axios({
      method: 'get',
      url: 'http://localhost:8080/api/cloudStorage',
      headers: { 
        'Authorization': userStore.token,
      },
      params: {
        id: route.params.fileId
      }
    })

    if (response.data && response.data.data) {
      file.value = response.data.data
    } else {
      console.error('Unexpected response format:', response.data)
    }
  } catch (error) {
    console.error('Error fetching file:', error)
  }
}

onMounted(fetchFile)
</script>
