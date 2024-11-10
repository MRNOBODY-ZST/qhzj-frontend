<template>
    <TransitionRoot as="template" :show="open" :appear="true">
        <Dialog class="relative z-[100]" @close="handleClose">
            <TransitionChild
                as="template"
                enter="ease-in-out duration-500"
                enter-from="opacity-0"
                enter-to="opacity-100"
                leave="ease-in-out duration-500"
                leave-from="opacity-100"
                leave-to="opacity-0"
            >
                <div
                    class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                />
            </TransitionChild>

            <div class="fixed inset-0 overflow-hidden">
                <div class="absolute inset-0 overflow-hidden">
                    <div
                        class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10"
                    >
                        <TransitionChild
                            as="template"
                            enter="transform transition ease-in-out duration-500 sm:duration-700"
                            enter-from="translate-x-full"
                            enter-to="translate-x-0"
                            leave="transform transition ease-in-out duration-500 sm:duration-700"
                            leave-from="translate-x-0"
                            leave-to="translate-x-full"
                        >
                            <DialogPanel
                                class="pointer-events-auto relative w-screen max-w-md"
                            >
                                <div
                                    class="flex h-screen flex-col overflow-hidden bg-white shadow-xl"
                                >
                                    <div
                                        class="px-4 sm:px-6 py-6 border-b border-gray-200"
                                    >
                                        <div
                                            class="flex items-start justify-between"
                                        >
                                            <DialogTitle
                                                class="text-lg font-semibold text-gray-900"
                                            >
                                                知识点详情：{{
                                                    knowledgeGraphNodeLabel
                                                }}
                                            </DialogTitle>
                                            <div
                                                class="ml-3 flex h-7 items-center"
                                            >
                                                <button
                                                    type="button"
                                                    class="relative rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                                    @click="handleClose"
                                                >
                                                    <span
                                                        class="absolute -inset-2.5"
                                                    />
                                                    <span class="sr-only"
                                                    >关闭面板</span
                                                    >
                                                    <XMarkIcon
                                                        class="h-6 w-6"
                                                        aria-hidden="true"
                                                    />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="relative flex-1 px-4 sm:px-6 overflow-y-auto"
                                    >
                                        <div class="py-6">
                                            <div
                                                ref="chart1"
                                                class="h-64 mb-6"
                                            ></div>
                                            <div
                                                ref="chart2"
                                                class="h-64"
                                            ></div>
                                        </div>
                                        <Divider></Divider>
                                        <div class="py-8 mx-auto">
                                            <dd class="font-semibold text-gray-900">
                                                知识点简介
                                            </dd>
                                            <dt class="mt-1 text-gray-600">
                                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque commodi corporis cum dolore expedita impedit nulla perferendis, porro sequi tempore. Enim, iure laborum minima nostrum obcaecati porro quis rem! Quia.
                                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid distinctio, dolore dolores dolorum eligendi fuga hic impedit in ipsam nesciunt, nisi praesentium quas repudiandae sit suscipit tenetur vitae. Explicabo, quaerat.
                                            </dt>
                                        </div>
                                        <div class="flex pb-8">
                                            <button
                                                type="button"
                                                @click="navigateToLearningCenter"
                                                class="flex-1 rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                                            >
                                                知识点学习中心
                                            </button>
                                            <button
                                                type="button"
                                                @click="navigateToDiscussion"
                                                class="ml-3 flex-1 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                                            >
                                                讨论区
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>

<script setup lang="ts">
import Divider from "@/components/Divider.vue"
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
    Dialog,
    DialogPanel,
    DialogTitle,
    TransitionChild,
    TransitionRoot
} from '@headlessui/vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import * as echarts from 'echarts'

interface Props {
    open?: boolean
    knowledgeGraphNodeId?: string
    knowledgeGraphNodeLabel?: string
    courseId?: string // 添加courseId属性
}

const props = defineProps<Props>()
const emit = defineEmits(['update:open'])
const router = useRouter()

const chart1 = ref<HTMLElement | null>(null)
const chart2 = ref<HTMLElement | null>(null)
let chartInstance1: echarts.ECharts | null = null
let chartInstance2: echarts.ECharts | null = null

const handleClose = () => {
    emit('update:open', false)
}

// 导航到学习中心
const navigateToLearningCenter = () => {
    if (props.courseId && props.knowledgeGraphNodeId) {
        router.push(`/course/knowledgegraph/learningcenter/${props.courseId}/${props.knowledgeGraphNodeId}`)
        handleClose()
    }
}

// 导航到讨论区
const navigateToDiscussion = () => {
    if (props.courseId && props.knowledgeGraphNodeId) {
        router.push(`/course/knowledgegraph/disscussion/${props.courseId}/${props.knowledgeGraphNodeId}`)
        handleClose()
    }
}

// 第一个饼图配置
const getPieChart1Options = () => ({
    title: {
        text: '知识掌握程度',
        left: 'center'
    },
    tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
        orient: 'horizontal',
        bottom: 10
    },
    series: [
        {
            name: '掌握情况',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 10,
                borderColor: '#fff',
                borderWidth: 2
            },
            label: {
                show: false,
                position: 'center'
            },
            emphasis: {
                label: {
                    show: true,
                    fontSize: 16,
                    fontWeight: 'bold'
                }
            },
            labelLine: {
                show: false
            },
            data: [
                { value: 35, name: '已掌握' },
                { value: 45, name: '部分掌握' },
                { value: 20, name: '未掌握' }
            ]
        }
    ]
})

// 第二个饼图配置
const getPieChart2Options = () => ({
    title: {
        text: '学习时长分布',
        left: 'center'
    },
    tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
        orient: 'horizontal',
        bottom: 10
    },
    series: [
        {
            name: '学习时长',
            type: 'pie',
            radius: '50%',
            data: [
                { value: 40, name: '视频学习' },
                { value: 30, name: '练习题' },
                { value: 20, name: '阅读资料' },
                { value: 10, name: '讨论交流' }
            ],
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            }
        }
    ]
})

// 初始化图表
const initCharts = () => {
    if (chart1.value && chart2.value) {
        chartInstance1 = echarts.init(chart1.value)
        chartInstance2 = echarts.init(chart2.value)

        chartInstance1.setOption(getPieChart1Options())
        chartInstance2.setOption(getPieChart2Options())
    }
}

// 处理窗口大小变化
const handleResize = () => {
    chartInstance1?.resize()
    chartInstance2?.resize()
}

// 监听侧边栏打开状态
watch(
    () => props.open,
    (newVal) => {
        if (newVal) {
            // 延迟初始化以确保 DOM 已经渲染
            setTimeout(() => {
                initCharts()
            }, 100)
        }
    }
)

onMounted(() => {
    window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    chartInstance1?.dispose()
    chartInstance2?.dispose()
})
</script>