<template>
    <TemplatePage>
        <BlogSection :posts="posts"> </BlogSection>
    </TemplatePage>
</template>

<script lang="ts" setup>
import TemplatePage from '@/components/Template.vue'
import BlogSection from '@/components/BlogSection.vue'
import axios from 'axios'
import smuLogo from "@/assets/icons/smulogo.svg"
import courseImage from "@/assets/images/1537506682268839.jpg"
import { useUserStore } from '@/stores/userStore'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const fetchAllCourse = async () => {
    const response = await axios.get('http://localhost:8080/api/course/all', {
        headers: {
            Authorization: userStore.token
        }
    })
    return response.data.data
}

let posts = [
    {
        id: 1,
        title: '移动通信网络优化',
        description:
            'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.',
        imageUrl: courseImage,
        date: 'Mar 16, 2020',
        datetime: '2020-03-16',
        author: {
            name: '杨华',
            imageUrl: smuLogo
        }
    }
]
</script>
