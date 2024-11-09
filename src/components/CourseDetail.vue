<template>
    <div class="relative bg-white mb-32">
        <div
            class="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8"
        >
            <div
                class="px-6 pb-24 pt-10 sm:pb-32 lg:col-span-7 lg:px-0 lg:pb-48 lg:pt-40 xl:col-span-6"
            >
                <div class="mx-auto max-w-lg lg:mx-0">
                    <img
                        class="h-11"
                        src="https://tailwindui.starxg.com/plus/img/logos/mark.svg?color=blue&amp;shade=600"
                        alt="Your Company"
                    />
                    <div class="hidden sm:mt-32 sm:flex lg:mt-16">
                        <div
                            class="relative rounded-full px-3 py-1 text-sm/6 text-gray-500 ring-1 ring-gray-900/10 hover:ring-gray-900/20"
                        >
                            Anim aute id magna aliqua ad ad non deserunt sunt.
                            <a
                                href="#"
                                class="whitespace-nowrap font-semibold text-blue-600"
                                ><span
                                    class="absolute inset-0"
                                    aria-hidden="true"
                                />Read more
                                <span aria-hidden="true">&rarr;</span></a
                            >
                        </div>
                    </div>
                    <h1
                        class="mt-24 text-pretty text-5xl font-semibold tracking-tight text-gray-900 sm:mt-10 sm:text-7xl"
                    >
                        Data to enrich your business
                    </h1>
                    <p
                        class="mt-8 text-pretty text-lg font-medium text-gray-500 sm:text-xl/8"
                    >
                        Anim aute id magna aliqua ad ad non deserunt sunt. Qui
                        irure qui lorem cupidatat commodo. Elit sunt amet fugiat
                        veniam occaecat.
                    </p>
                    <div class="mt-10 flex items-center gap-x-6">
                        <a
                            href="#"
                            class="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                            >Get started</a
                        >
                        <a
                            href="#"
                            class="text-sm/6 font-semibold text-gray-900"
                            >Learn more <span aria-hidden="true">→</span></a
                        >
                    </div>
                </div>
            </div>
            <div
                class="relative lg:col-span-5 lg:-mr-8 xl:absolute xl:inset-0 xl:left-1/2 xl:mr-0"
            >
                <img
                    class="aspect-[3/2] w-full bg-gray-50 object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                    src="https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2102&q=80"
                    alt=""
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import CourseFeature from '@/components/CourseFeature.vue'
import smuLogo from '@/assets/icons/smulogo.svg'

interface Course {
    courseName: string
    courseDescription: string
    courseImage: string
}

interface Props {
    course?: Course
}

const props = withDefaults(defineProps<Props>(), {
    course: () => ({
        courseName: '高级程序语言基础',
        courseDescription:
            '《高级语言程序设计》是一门重要的专业基础课程。本门课程主要介绍程序设计的基本知识、基本语法、基本控制结构、编程方法和常用算法，同时介绍一种高级语言（C++语言)，为其它专业课程奠定程序设计的基础。C++语言又可作为其它专业课程的编程工具。通过本门课程的学习，使学生能够将数学基础理论和专业知识结合，在掌握操作与编程技能的同时,提高其综合分析与解决问题的能力，并用于计算机系统的研发和维护，适应专业人才的培养要求。',
        courseImage: ''
    })
})
</script>
