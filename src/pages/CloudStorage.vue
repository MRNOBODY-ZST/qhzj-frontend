<template>
    <TemplatePage>
        <FileGridList :files="files"></FileGridList>
    </TemplatePage>
</template>

<script lang="ts" setup>
import TemplatePage from '@/components/Template.vue'
import FileGridList, { type File } from '@/components/FileGridList.vue'
import { ref } from 'vue'
import axios from 'axios'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()

let files = ref<File[]>([])

const fetchFiles = async () => {
    const response = await axios.get(
        'http://localhost:8080/api/cloudStorage/all',
        {
            headers: {
                Authorization: userStore.token
            }
        }
    )
    files.value = response.data.data
}

fetchFiles()
console.log(files.value)
</script>
