<template>
    <div class="bg-white">
        <header>
            <nav class="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
                <a href="#" class="-m-1.5 p-1.5">
                    <span class="sr-only">Your Company</span>
                    <img class="h-12 w-auto" src="../assets/icons/smulogo.svg">
                </a>
                <div class="flex lg:hidden">
                    <button type="button"
                        class="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                        @click="mobileMenuOpen = true">
                        <span class="sr-only">Open main menu</span>
                        <Bars3Icon class="size-6" aria-hidden="true" />
                    </button>
                </div>
                <div class="hidden lg:flex lg:gap-x-12">
                    <a v-for="item in navigation" :key="item.name" :href="item.href"
                        class="text-sm/6 font-semibold text-gray-900">{{ item.name }}</a>
                    <a href="/Login" class="text-sm/6 font-semibold text-gray-900">登录 <span aria-hidden="true">&rarr;</span></a>
                </div>
            </nav>
            <Dialog class="lg:hidden" @close="mobileMenuOpen = false" :open="mobileMenuOpen">
                <div class="fixed inset-0 z-50" />
                <DialogPanel
                    class="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                    <div class="flex items-center justify-between">
                        <a href="#" class="-m-1.5 p-1.5">
                            <span class="sr-only">Your Company</span>
                            <img class="h-8 w-auto"
                                src="https://tailwindui.starxg.com/plus/img/logos/mark.svg?color=indigo&shade=600" alt="" />
                        </a>
                        <button type="button" class="-m-2.5 rounded-md p-2.5 text-gray-700" @click="mobileMenuOpen = false">
                            <span class="sr-only">Close menu</span>
                            <XMarkIcon class="size-6" aria-hidden="true" />
                        </button>
                    </div>
                    <div class="mt-6 flow-root">
                        <div class="-my-6 divide-y divide-gray-500/10">
                            <div class="space-y-2 py-6">
                                <a v-for="item in navigation" :key="item.name" :href="item.href"
                                    class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">{{
                                        item.name }}</a>
                            </div>
                            <div class="py-6">
                                <a href="#"
                                    class="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Log
                                    in</a>
                            </div>
                        </div>
                    </div>
                </DialogPanel>
            </Dialog>
        </header>

        <main class="isolate">
            <!-- Hero section -->
            <div class="relative isolate -z-10 -mt-28">
                <svg class="absolute inset-x-0 top-0 -z-10 h-[64rem] w-full stroke-gray-200 [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)]"
                    aria-hidden="true">
                    <defs>
                        <pattern id="1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84" width="200" height="200" x="50%" y="-1"
                            patternUnits="userSpaceOnUse">
                            <path d="M.5 200V.5H200" fill="none" />
                        </pattern>
                    </defs>
                    <svg x="50%" y="-1" class="overflow-visible fill-gray-50">
                        <path d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
                            stroke-width="0" />
                    </svg>
                    <rect width="100%" height="100%" stroke-width="0" fill="url(#1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84)" />
                </svg>
                <div class="absolute top-0 right-0 left-1/2 -z-10 -ml-24 transform-gpu overflow-hidden blur-3xl lg:ml-24 xl:ml-48"
                    aria-hidden="true">
                    <div class="aspect-801/1036 w-[50.0625rem] bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
                        style="clip-path: polygon(63.1% 29.5%, 100% 17.1%, 76.6% 3%, 48.4% 0%, 44.6% 4.7%, 54.5% 25.3%, 59.8% 49%, 55.2% 57.8%, 44.4% 57.2%, 27.8% 47.9%, 35.1% 81.5%, 0% 97.7%, 39.2% 100%, 35.2% 81.4%, 97.2% 52.8%, 63.1% 29.5%)" />
                </div>
                <div class="overflow-hidden">
                    <div class="mx-auto max-w-7xl px-6 pt-36 pb-32 sm:pt-60 lg:px-8 lg:pt-32">
                        <div class="mx-auto max-w-2xl gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center">
                            <div class="relative w-full lg:max-w-xl lg:shrink-0 xl:max-w-2xl">
                                <h1 class="text-5xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-7xl">
                                    致力于更高效的学习与办公</h1>
                                <p
                                    class="mt-10 text-lg font-medium text-pretty text-gray-500 sm:max-w-md sm:text-xl/8 lg:max-w-none">
                                    启航智教作为一款智能移动学习软件，基于微服务架构，集知识管理、课程学习、专题创作为一体，
                                    为用户提供一站式的学习与工作环境。其强大的功能与便捷的使用体验，成为了广大师生和学习者的得力助手，
                                    在推动教育信息化、促进终身学习方面发挥着重要作用。</p>
                            </div>
                            <div class="mt-14 flex justify-end gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0">
                                <div
                                    class="ml-auto w-44 flex-none space-y-8 pt-32 sm:ml-0 sm:pt-80 lg:order-last lg:pt-36 xl:order-none xl:pt-80">
                                    <div class="relative">
                                        <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&h=528&q=80"
                                            alt=""
                                            class="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                        <div
                                            class="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                                    </div>
                                </div>
                                <div class="mr-auto w-44 flex-none space-y-8 sm:mr-0 sm:pt-52 lg:pt-36">
                                    <div class="relative">
                                        <img src="https://images.unsplash.com/photo-1485217988980-11786ced9454?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&h=528&q=80"
                                            alt=""
                                            class="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                        <div
                                            class="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                                    </div>
                                    <div class="relative">
                                        <img src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-x=.4&w=396&h=528&q=80"
                                            alt=""
                                            class="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                        <div
                                            class="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                                    </div>
                                </div>
                                <div class="w-44 flex-none space-y-8 pt-32 sm:pt-0">
                                    <div class="relative">
                                        <img src="https://images.unsplash.com/photo-1670272504528-790c24957dda?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=left&w=400&h=528&q=80"
                                            alt=""
                                            class="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                        <div
                                            class="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                                    </div>
                                    <div class="relative">
                                        <img src="https://images.unsplash.com/photo-1670272505284-8faba1c31f7d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&h=528&q=80"
                                            alt=""
                                            class="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg" />
                                        <div
                                            class="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Content section -->
            <div class="mx-auto -mt-12 max-w-7xl px-6 sm:mt-0 lg:px-8 xl:-mt-8">
                <div class="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
                    <h2 class="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">我们的使命</h2>
                    <div class="mt-6 flex flex-col gap-x-8 gap-y-20 lg:flex-row">
                        <div class="lg:w-full lg:max-w-2xl lg:flex-auto">
                            <p class="text-xl/8 text-gray-600">为学生提供个性化的学习体验。
                                根据学生的学习记录和行为数据，平台为学生推荐适合他们的学习内容和学习路径，帮助他们更高效地学习。
                                同时，学生可以在平台上与教师和同学进行交流互动，解决学习中遇到的问题。</p>
                            <p class="mt-10 text-xl/8 text-gray-600">提供丰富多样的教学工具和资源，助力教师创新教学方法。
                                教师可以利用平台的互动功能，如签到、提问、讨论等，增强课堂的参与度和趣味性；
                                还可以通过在线作业和考试功能，及时了解学生的学习情况，调整教学策略。</p>
                            <p class="mt-10 text-xl/8 text-gray-600">积极探索新的教育模式和技术应用，引领教育行业的发展。
                                我们不断尝试将知识图谱、大模型等技术融入到平台中，为用户提供更加智能化的学习服务。
                                同时，我们也与各大教育机构和企业合作，开展在线教育实验项目，探索新的教学方法和教育理念，为教育行业的创新发展提供实践经验和参考。</p>
                        </div>
                        <div class="lg:flex lg:flex-auto lg:justify-center">
                            <dl class="w-64 space-y-8 xl:w-80">
                                <div v-for="stat in stats" :key="stat.label" class="flex flex-col-reverse gap-y-4">
                                    <dt class="text-base/7 text-gray-600">{{ stat.label }}</dt>
                                    <dd class="text-5xl font-semibold tracking-tight text-gray-900">{{ stat.value }}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Image section -->
            <div class="mt-20 sm:mt-20 xl:mx-auto xl:max-w-7xl xl:px-8">
                <img src="../assets/images/smu2.jpg"
                    alt="" class="aspect-5/2 w-full object-cover xl:rounded-3xl" />
            </div>

            <!-- Values section -->
            <div class="mx-auto mt-20 max-w-7xl px-6 sm:mt-20 lg:px-8">
                <div class="mx-auto max-w-2xl lg:mx-0">
                    <h2 class="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">价值</h2>
                    <p class="mt-6 text-lg/8 text-gray-600">我们的项目致力于通过创新技术和丰富资源，打破时空限制，推动教育公平，提升教育质量，
                        促进终身学习，为个人成长和社会进步创造巨大价值。</p>
                </div>
                <dl
                    class="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-base/7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    <div v-for="value in values" :key="value.name">
                        <dt class="font-semibold text-gray-900">{{ value.name }}</dt>
                        <dd class="mt-1 text-gray-600">{{ value.description }}</dd>
                    </div>
                </dl>
            </div>

            <!-- Team section -->
            <div class="mx-auto mt-24 max-w-7xl px-6 sm:mt-24 lg:px-8">
                <div class="mx-auto max-w-2xl lg:mx-0">
                    <h2 class="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">团队</h2>
                    <p class="mt-6 text-lg/8 text-gray-600">我们是一支富有创新精神、专业素养卓越且充满激情与活力的团队，致力于以先进技术和优质服务推动教育的进步与发展。</p>
                </div>
                <ul role="list"
                    class="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-16 text-center sm:grid-cols-3 md:grid-cols-4 lg:mx-0 lg:max-w-none lg:grid-cols-5 xl:grid-cols-6">
                    <li v-for="person in team" :key="person.name">
                        <img class="mx-auto size-24 rounded-full" :src="person.imageUrl" alt="" />
                        <h3 class="mt-6 text-base/7 font-semibold tracking-tight text-gray-900">{{ person.name }}</h3>
                        <p class="text-sm/6 text-gray-600">{{ person.role }}</p>
                    </li>
                </ul>
            </div>

            <!-- Blog section -->
            <div class="mx-auto mt-24 max-w-7xl px-6 sm:mt-24 lg:px-8">
                <div class="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
                    <h2 class="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">博客</h2>
                    <p class="mt-6 text-lg/8 text-gray-600">了解如何通过我们的专家建议开启您的学习与办公之旅。</p>
                </div>
                <div class="mx-auto mt-24 max-w-7xl px-6 sm:mt-12 lg:px-8">
                    <BlogSection :posts="blogPosts" />
                </div>
            </div>
        </main>

        <!-- Footer -->
        <footer class="bg-white">
            <div class="mx-auto max-w-7xl px-6 py-16 border sm:py-24 mt-20 lg:px-8 lg:py-12">
                <div class="mb-10 xl:grid xl:grid-cols-3 xl:gap-8">
                    <div class="grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div class="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 class="text-sm/6 font-semibold text-gray-900">资源中心</h3>
                                <ul role="list" class="mt-6 space-y-4">
                                    <li v-for="item in footerNavigation.resource" :key="item.name">
                                        <a :href="item.href" class="text-sm/6 text-gray-600 hover:text-gray-900">{{
                                            item.name
                                        }}</a>
                                    </li>
                                </ul>
                            </div>
                            <div class="mt-10 md:mt-0">
                                <h3 class="text-sm/6 font-semibold text-gray-900">支持</h3>
                                <ul role="list" class="mt-6 space-y-4">
                                    <li v-for="item in footerNavigation.support" :key="item.name">
                                        <a :href="item.href" class="text-sm/6 text-gray-600 hover:text-gray-900">{{
                                            item.name
                                        }}</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div class="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 class="text-sm/6 font-semibold text-gray-900">法律</h3>
                                <ul role="list" class="mt-6 space-y-4">
                                    <li v-for="item in footerNavigation.legal" :key="item.name">
                                        <a :href="item.href" class="text-sm/6 text-gray-600 hover:text-gray-900">{{
                                            item.name
                                        }}</a>
                                    </li>
                                </ul>
                            </div>
                            <div class="mt-10 md:mt-0">
                                <h3 class="text-sm/6 font-semibold text-gray-900">启航智教</h3>
                                <ul role="list" class="mt-6 space-y-4">
                                    <li v-for="item in footerNavigation.qhzj" :key="item.name">
                                        <a :href="item.href" class="text-sm/6 text-gray-600 hover:text-gray-900">{{
                                            item.name
                                        }}</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <hr>
                <div class="mt-12 border-t border-white/10 sm:mt-20 lg:mt-6">
                    <p class="text-sm/6 text-gray-400">&copy; 2024 Your Company, Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    </div>
</template>
  
<script setup>
import { defineComponent, h, ref } from 'vue'
import { Dialog, DialogPanel } from '@headlessui/vue'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import BlogSection from '@/components/BlogSection.vue';

const navigation = [
    { name: '主页', href: '#' },
    { name: '介绍', href: '/Introduction' },
    { name: '购买', href: '/Purchase' },
    { name: '关于', href: '#' },
]
const stats = [
    { label: '每日活跃用户数量', value: '10,000+' },
    { label: '在线课程资源', value: '5,000+' },
    { label: '平均用户满意度', value: '98%' },
]
const values = [
    {
        name: '促进教育公平',
        description:
            '打破地域与经济限制，让偏远地区、贫困家庭的学生也能轻松获取海量优质教育资源，使人人皆有平等接受教育的机会。',
    },
    {
        name: '助力个性化学习',
        description:
            '依据学生的学习轨迹、兴趣偏好、知识掌握程度等数据，精准推送适配的学习内容与学习计划，激发学生的学习潜能，实现因材施教。',
    },
    {
        name: '创新教学模式',
        description:
            '为教师提供多元化教学工具，如互动课堂、线上作业批改、智能测评等，支持翻转课堂、混合式教学等创新教学法落地，提升教学成效。',
    },
    {
        name: '提升学习效率',
        description:
            '整合碎片化时间，学生随时随地开启学习，借助知识图谱、智能答疑等功能，快速定位知识难点，精准攻克，减少学习时间的浪费。',
    },
    {
        name: '培养终身学习意识',
        description:
            '面向社会全体开放，涵盖职场技能、兴趣爱好、生活百科等丰富课程，满足不同年龄段、不同职业人群的学习渴望，助力全民养成终身学习习惯。',
    },
    {
        name: '推动教育信息化发展',
        description:
            '作为教育科技先锋，积累海量教育大数据，反哺教育研究与政策制定，引领行业探索数字化转型路径，促进整个教育生态的良性发展',
    },
]
const team = [
    {
        name: 'Michael Foster',
        role: 'Co-Founder / CTO',
        imageUrl:
            'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80',
    },
    {
        name: 'Leslie Alexander',
        role: 'Business Relations',
        imageUrl:
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
        name: 'Tom Cook',
        role: 'Director of Product',
        imageUrl:
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    // More people...
]
const blogPosts = [
    {
        id: 1,
        title: 'Vel expedita assumenda placeat aut nisi optio voluptates quas',
        href: '#',
        description:
            'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.',
        imageUrl:
            'https://images.unsplash.com/photo-1496128858413-b36217c2ce36?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=3603&q=80',
        date: 'Mar 16, 2020',
        datetime: '2020-03-16',
        author: {
            name: 'Michael Foster',
            imageUrl:
                'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        }
    },
    {
        id: 2,
        title: 'Vel expedita assumenda placeat aut nisi optio voluptates quas',
        href: '#',
        description:
            'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.',
        imageUrl:
            'https://images.unsplash.com/photo-1496128858413-b36217c2ce36?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=3603&q=80',
        date: 'Mar 16, 2020',
        datetime: '2020-03-16',
        author: {
            name: 'Michael Foster',
            imageUrl:
                'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        }
    },
    {
        id: 3,
        title: 'Vel expedita assumenda placeat aut nisi optio voluptates quas',
        href: '#',
        description:
            'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.',
        imageUrl:
            'https://images.unsplash.com/photo-1496128858413-b36217c2ce36?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=3603&q=80',
        date: 'Mar 16, 2020',
        datetime: '2020-03-16',
        author: {
            name: 'Michael Foster',
            imageUrl:
                'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        }
    }
    // more blogs
]
const footerNavigation = {
    resource: [
        { name: '定价与购买', href: '#' },
        { name: '下载中心', href: '#' },
        { name: '交流社区', href: '#' },
        { name: '帮助中心', href: '#' },
    ],
    support: [
        { name: '帮助中心', href: '#' },
        { name: '开放平台', href: '#' },
        { name: '使用手册', href: '#' },
        { name: '合作伙伴', href: '#' },
    ],
    legal: [
        { name: '法律声明', href: '#' },
        { name: '服务条款', href: '#' },
        { name: '隐私策略', href: '#' },
        { name: '许可证', href: '#' },
    ],
    qhzj: [
        { name: '服务状态中心', href: '#' },
        { name: '加入我们', href: '#' },
    ],
}
const mobileMenuOpen = ref(false)
</script>