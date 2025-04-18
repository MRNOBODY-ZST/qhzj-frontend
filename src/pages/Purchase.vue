<template>
    <div class="bg-white">
        <header>
            <nav class="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
                <a href="#" class="-m-1.5 p-1.5">
                    <span class="sr-only">上海海事大学</span>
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
                    <a href="/login" class="text-sm/6 font-semibold text-gray-900">登录 <span aria-hidden="true">&rarr;</span></a>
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

        <main>

            <!-- Pricing section -->
            <div class="mx-auto max-w-7xl px-6 sm:mt-10 lg:px-8">
                <div class="mx-auto max-w-4xl text-center">
                    <p class="mt-2 text-balance text-5xl font-semibold tracking-tight text-gray-900 sm:text-6xl">启航智教，让学习更高效，让成长更精彩！</p>
                </div>
                <p class="mx-auto mt-6 max-w-2xl text-pretty text-center text-lg font-medium text-gray-600 sm:text-xl/8">
                    随时随地，海量课程随心选，名师讲授、名校资源，尽在指尖。<br>
                    互动课堂，提问答疑无界限，同学交流、老师辅导，学习氛围浓厚。<br>
                    个性化学习，智能推荐专属内容，查漏补缺、巩固提升，效率倍增。</p>
                <div class="mt-16 flex justify-center">
                    <fieldset aria-label="Payment frequency">
                        <RadioGroup v-model="frequency"
                            class="grid grid-cols-2 gap-x-1 rounded-full p-1 text-center text-xs/5 font-semibold ring-1 ring-inset ring-gray-200">
                            <RadioGroupOption as="template" v-for="option in pricing.frequencies" :key="option.value"
                                :value="option" v-slot="{ checked }">
                                <div
                                    :class="[checked ? 'bg-indigo-600 text-white' : 'text-gray-500', 'cursor-pointer rounded-full px-2.5 py-1']">
                                    {{ option.label }}</div>
                            </RadioGroupOption>
                        </RadioGroup>
                    </fieldset>
                </div>
                <div
                    class="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-8 md:max-w-2xl md:grid-cols-2 lg:max-w-4xl xl:mx-0 xl:max-w-none xl:grid-cols-4">
                    <div v-for="tier in pricing.tiers" :key="tier.id"
                        :class="[tier.mostPopular ? 'ring-2 ring-indigo-600' : 'ring-1 ring-gray-200', 'rounded-3xl p-8']">
                        <h2 :id="tier.id"
                            :class="[tier.mostPopular ? 'text-indigo-600' : 'text-gray-900', 'text-lg/8 font-semibold']">{{
                                tier.name }}</h2>
                        <p class="mt-4 text-sm/6 text-gray-600">{{ tier.description }}</p>
                        <p class="mt-6 flex items-baseline gap-x-1">
                            <span class="text-4xl font-semibold tracking-tight text-gray-900">{{ tier.price[frequency.value]
                            }}</span>
                            <span class="text-sm/6 font-semibold text-gray-600">{{ frequency.priceSuffix }}</span>
                        </p>
                        <a :href="tier.href" :aria-describedby="tier.id"
                            :class="[tier.mostPopular ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500' : 'text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300', 'mt-6 block rounded-md px-3 py-2 text-center text-sm/6 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600']">购买</a>
                        <ul role="list" class="mt-8 space-y-3 text-sm/6 text-gray-600">
                            <li v-for="feature in tier.features" :key="feature" class="flex gap-x-3">
                                <CheckIcon class="h-6 w-5 flex-none text-indigo-600" aria-hidden="true" />
                                {{ feature }}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Testimonial section -->
            <div class="mx-auto mt-24 max-w-7xl sm:mt-20 sm:px-6 lg:px-8">
                <div
                    class="relative overflow-hidden px-6 py-20 shadow-xl sm:rounded-3xl sm:px-10 sm:py-24 md:px-12 lg:px-20">
                    <img class="absolute inset-0 size-full object-cover "
                        src="../assets/images/smu.jpg">
                    <div class="absolute inset-0 mix-blend-multiply" />
                    <div class="absolute -left-80 -top-56 transform-gpu blur-3xl" aria-hidden="true">
                        <div class="aspect-[1097/845] w-[68.5625rem]"
                            style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" />
                    </div>
                    <div class="hidden md:absolute md:bottom-16 md:left-[50rem] md:block md:transform-gpu md:blur-3xl"
                        aria-hidden="true">
                        <div class="aspect-[1097/845] w-[68.5625rem]"
                            style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" />
                    </div>
                    <div class="relative mx-auto max-w-2xl lg:mx-0">
                        <img class="h-12 w-auto"
                            src="https://tailwindui.starxg.com/plus/img/logos/workcation-logo-white.svg" alt="" />
                        <figure>
                            <blockquote class="mt-6 text-lg font-semibold text-white sm:text-xl/8">
                                <p>“无论是学术研究还是兴趣爱好，我们为您提供丰富的课程资源和学习材料，满足您的多样化学习需求。
                                    启航智教，让学习成为一种享受，让知识触手可及。立即加入我们，一起探索无限可能！”</p>
                            </blockquote>
                            <figcaption class="mt-6 text-base text-white">
                                <div class="font-semibold">Judith Black</div>
                                <div class="mt-1">CEO of Workcation</div>
                            </figcaption>
                        </figure>
                    </div>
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
import { ref } from 'vue'
import {
    Dialog,
    DialogPanel,
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    RadioGroup,
    RadioGroupOption,
} from '@headlessui/vue'
import { Bars3Icon, MinusSmallIcon, PlusSmallIcon, XMarkIcon } from '@heroicons/vue/24/outline'
import { CheckIcon } from '@heroicons/vue/20/solid'

const navigation = [
    { name: '主页', href: '#' },
    { name: '介绍', href: '/Introduction' },
    { name: '购买', href: '/Purchase' },
    { name: '关于', href: '#' },
]
const pricing = {
    frequencies: [
        { value: '月', label: '每月', priceSuffix: '/月' },
        { value: '年', label: '每年', priceSuffix: '/年' },
    ],
    tiers: [
        {
            name: '基础版',
            id: 'tier-hobby',
            href: '#',
            price: { 月: '$19', 年: '$199' },
            description: 'The essentials to provide your best work for clients.',
            features: ['5 products', 'Up to 1,000 subscribers', 'Basic analytics'],
            mostPopular: false,
        },
        {
            name: '进阶版',
            id: 'tier-freelancer',
            href: '#',
            price: { 月: '$29', 年: '$299' },
            description: 'The essentials to provide your best work for clients.',
            features: ['5 products', 'Up to 1,000 subscribers', 'Basic analytics', '48-hour support response time'],
            mostPopular: false,
        },
        {
            name: '专业版',
            id: 'tier-startup',
            href: '#',
            price: { 月: '$59', 年: '$599' },
            description: 'A plan that scales with your rapidly growing business.',
            features: [
                '25 products',
                'Up to 10,000 subscribers',
                'Advanced analytics',
                '24-hour support response time',
                'Marketing automations',
            ],
            mostPopular: true,
        },
        {
            name: '企业版',
            id: 'tier-enterprise',
            href: '#',
            price: { 月: '$99', 年: '$999' },
            description: 'Dedicated support and infrastructure for your company.',
            features: [
                'Unlimited products',
                'Unlimited subscribers',
                'Advanced analytics',
                '1-hour, dedicated support response time',
                'Marketing automations',
                'Custom reporting tools',
            ],
            mostPopular: false,
        },
    ],
}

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
const frequency = ref(pricing.frequencies[0])
</script>