<template>
    <div class="relative bg-white mb-32">
        <div
            class="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8"
        >
            <div
                class="px-6 pb-24 pt-10 sm:pb-32 lg:col-span-7 lg:px-0 lg:pb-48 lg:pt-40 xl:col-span-6"
            >
                <div class="mx-auto max-w-lg lg:mx-0">
                    <img class="h-16" :src="smuLogo" alt="Your Company" />
                    <div class="hidden sm:mt-16 sm:flex lg:mt-8">
                        <div
                            class="relative rounded-full px-3 py-1 text-sm/6 text-gray-500 ring-1 ring-gray-900/10 hover:ring-gray-900/20"
                        >
                            知识点学习中心
                            <a
                                href="#"
                                class="whitespace-nowrap font-semibold text-blue-600"
                                ><span
                                    class="absolute inset-0"
                                    aria-hidden="true"
                                />进入 <span aria-hidden="true">&rarr;</span></a
                            >
                        </div>
                    </div>
                    <h1
                        class="mt-24 text-pretty text-5xl font-semibold tracking-tight text-gray-900 sm:mt-10 sm:text-7xl"
                    >
                        {{ courseName }}
                    </h1>
                    <p
                        class="mt-8 text-pretty text-lg font-medium text-gray-500 sm:text-xl/8"
                    >
                        {{ courseDescription }}
                    </p>
                    <div class="mt-10 flex items-center gap-x-6">
                        <button
                            @click="navigateToKnowledgeGraph"
                            class="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            知识图谱
                        </button>
                        <button
                            @click="navigateToDiscussion"
                            class="text-sm/6 font-semibold text-gray-900"
                        >
                            讨论区 <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </div>
            </div>
            <div
                class="relative lg:col-span-5 lg:-mr-8 xl:absolute xl:inset-0 xl:left-1/2 xl:mr-0"
            >
                <img
                    class="aspect-[3/2] w-full bg-gray-50 object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                    :alt="courseName"
                    :src="courseImage"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import smuLogo from '@/assets/icons/smulogo.svg'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface Props {
    courseName: string
    courseDescription: string
    courseImage: string
    courseId: string
}

const navigateToKnowledgeGraph = () => {
    if (props.courseId) {
        router.push(`/course/knowledgegraph/${props.courseId}`)
    }
}

const navigateToDiscussion = () => {
    if (props.courseId) {
        router.push(`/course/discussion/${props.courseId}`)
    }
}

const props = defineProps<Props>()

let courseImage = ref<string>(props.courseImage)
let courseName = ref<string>(props.courseName)
let courseDescription = ref<string>(props.courseDescription)
</script>
