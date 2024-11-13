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
import courseImage from "@/assets/images/20241113160535.png"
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
            '《移动通信网络优化技术》为通信工程专业实践类课程，通过介绍移动通信的网络架构(architecture)，网元(network element)，网络信令(network signaling),让学生能够清楚的掌握网络优化技术的基础理论知识；通过介绍优化软件工具的使用和室内外信号的采集测试和分析，以及部分优化专项质量的提升，让学生掌握路测人员利用工具正确数据采集和数据整理的技能要求。同时，通过实施智慧航运和港口应用背景下的项目式实践教学，培养学生解决复杂移动通信网络工程问题的能力和创新能力，提升学生的职业素养和迁移能力，为学生的终身持续发展奠定了坚实的基础。',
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
