<template>
    <div class="bg-white">
        <div
            class="mx-auto max-w-2xl px-32 py-auto sm:px-6 sm:py-32 lg:max-w-7xl lg:px-8"
        >
            <div class="mx-auto max-w-3xl text-center">
                <h2
                    class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
                >
                    知识点统计
                </h2>
                <p class="mt-4 text-gray-500">
                    本课程共有{{ nodeCount }}个知识点，其中：
                </p>
            </div>

            <div class="mt-16 space-y-16">
                <div
                    v-for="(feature, featureIdx) in features"
                    :key="feature.name"
                    class="flex flex-col-reverse lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-8"
                >
                    <!-- 文字说明部分 -->
                    <div
                        :class="[
                            featureIdx % 2 === 0
                                ? 'lg:col-start-1'
                                : 'lg:col-start-6',
                            'mt-6 lg:col-span-7 lg:row-start-1 lg:mt-0'
                        ]"
                    >
                        <h3 class="text-lg text-gray-900 font-bold">
                            {{ feature.name }}
                        </h3>
                        <p class="mt-2 text-sm text-gray-500">
                            {{ feature.description }}
                        </p>
                    </div>
                    <!-- 统计卡片部分 -->
                    <div
                        :class="[
                            featureIdx % 2 === 0
                                ? 'lg:col-start-8'
                                : 'lg:col-start-1',
                            'flex-auto lg:col-span-5 lg:row-start-1'
                        ]"
                    >
                        <div
                            class="relative overflow-hidden rounded-lg bg-white px-4 pb-12 pt-5 shadow sm:px-6 sm:pt-6"
                        >
                            <dt>
                                <div
                                    class="absolute rounded-md bg-indigo-500 p-3"
                                >
                                    <component
                                        :is="feature.icon"
                                        aria-hidden="true"
                                        class="h-6 w-6 text-white"
                                    />
                                </div>
                                <p
                                    class="ml-16 truncate text-sm font-medium text-gray-500"
                                >
                                    {{ feature.statName }}
                                </p>
                            </dt>
                            <dd class="ml-16 flex items-baseline pb-6 sm:pb-7">
                                <p class="text-2xl font-semibold text-gray-900">
                                    {{ feature.stat }}
                                </p>
                                <p
                                    :class="[
                                        feature.changeType === 'increase'
                                            ? 'text-green-600'
                                            : 'text-red-600',
                                        'ml-2 flex items-baseline text-sm font-semibold'
                                    ]"
                                >
                                    <ArrowUpIcon
                                        v-if="feature.changeType === 'increase'"
                                        aria-hidden="true"
                                        class="h-5 w-5 shrink-0 self-center text-green-500"
                                    />
                                    <ArrowDownIcon
                                        v-else
                                        aria-hidden="true"
                                        class="h-5 w-5 shrink-0 self-center text-red-500"
                                    />
                                    <span class="sr-only"
                                        >{{
                                            feature.changeType === 'increase'
                                                ? 'Increased'
                                                : 'Decreased'
                                        }}
                                        by</span
                                    >
                                    {{ feature.change }}
                                </p>
                                <div
                                    class="absolute inset-x-0 bottom-0 bg-gray-50 px-4 py-4 sm:px-6"
                                >
                                    <div class="text-sm">
                                        <a
                                            class="font-medium text-indigo-600 hover:text-indigo-500"
                                            href="#"
                                        >
                                            查看<span class="sr-only">
                                                {{ feature.statName }}
                                                stats</span
                                            >
                                        </a>
                                    </div>
                                </div>
                            </dd>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/vue/20/solid'
import {
    AcademicCapIcon,
    CubeTransparentIcon,
    EnvelopeOpenIcon,
    BeakerIcon
} from '@heroicons/vue/24/outline'

let nodeCount = 114

const features = [
    {
        name: '章节方面',
        description:
            '移动通信网络优化是一门理论与实践紧密结合的专业核心课程。课程设置遵循"知识体系完整、能力培养递进、思政元素融入"的原理，通过"背景及概述"、"天馈系统常用参数含义"、"移动通信优化技术原理与方法"、"测试信令流程Uu口信息"、"移动通信网络优化专题"和"综合项目实践"六个章节，构建了完整的知识架构。',
        icon: AcademicCapIcon,
        statName: '章节数量',
        stat: '6',
        change: '100%',
        changeType: 'increase'
    },
    {
        name: '知识体系方面',
        description:
            '课程涵盖了从移动通信发展史到5G/6G前沿技术，从基础理论到工程应用的全过程。其中，有24个知识点被标记为重点内容，12个知识点被标记为难点内容，体现了课程的专业深度和挑战性。课程特别强调Massive MIMO、智能天线、网络优化等关键技术的掌握，这些都是当前移动通信领域的核心技术。',
        icon: CubeTransparentIcon,
        statName: '重难点内容',
        stat: '36',
        change: '50%',
        changeType: 'increase'
    },
    {
        name: '能力培养方面',
        description:
            '课程设置了循序渐进的实验体系，包括硬件平台认知、网络拓扑配置、路测系统操作、信令流程分析等实验环节。42个知识点支撑理论认知目标，12个知识点支撑实践操作目标，14个知识点支撑工程应用目标，形成了"认知-实践-应用"的能力培养链条。',
        icon: BeakerIcon,
        statName: '能力培养内容',
        stat: '68',
        change: '75%',
        changeType: 'increase'
    },
    {
        name: '思政教育方面',
        description:
            '课程巧妙融入了15个思政元素，覆盖了从移动通信发展历史到工程伦理的多个维度。特别是在移动通信核心技术、智慧航运通信、港口智能信息化等内容中，通过展示我国在通信领域的创新成果，培养学生的民族自信心和责任感。9个知识点直接支撑素养目标，体现了课程对学生综合素质培养的重视。',
        icon: EnvelopeOpenIcon,
        statName: '思政点个数',
        stat: '15',
        change: '50%',
        changeType: 'increase'
    }
]
</script>
