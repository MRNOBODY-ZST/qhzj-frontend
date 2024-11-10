<script setup lang="ts">
import Template from '@/components/Template.vue'
import * as echarts from 'echarts'
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import 'vditor/dist/index.css'
import Vditor from 'vditor'
import Divider from "@/components/Divider.vue"

// Chart refs with proper typing
const chart1 = ref<HTMLElement | null>(null)
const chart2 = ref<HTMLElement | null>(null)
let chartInstance1: echarts.ECharts | null = null
let chartInstance2: echarts.ECharts | null = null

// Vditor preview element ref
const md_content = ref<string>("# Markdown Content\n\nThis is a test content.")

const getPieChart1Options = () => ({
    title: {
        text: '知识掌握程度',
        left: 'center',
        top: 20,
        textStyle: {
            fontSize: 16,
            fontWeight: 'bold'
        }
    },
    tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
        orient: 'horizontal',
        bottom: 12,
        itemWidth: 14,
        itemHeight: 14,
        textStyle: {
            fontSize: 14
        }
    },
    series: [
        {
            name: '掌握情况',
            type: 'pie',
            radius: ['45%', '75%'],
            center: ['50%', '50%'],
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

const getPieChart2Options = () => ({
    title: {
        text: '学习时长分布',
        left: 'center',
        top: 20,
        textStyle: {
            fontSize: 16,
            fontWeight: 'bold'
        }
    },
    tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
        orient: 'horizontal',
        bottom: 12,
        itemWidth: 14,
        itemHeight: 14,
        textStyle: {
            fontSize: 14
        }
    },
    series: [
        {
            name: '学习时长',
            type: 'pie',
            radius: '75%',
            center: ['50%', '50%'],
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

const initCharts = () => {
    if (chart1.value && chart2.value) {
        chartInstance1 = echarts.init(chart1.value)
        chartInstance2 = echarts.init(chart2.value)

        chartInstance1.setOption(getPieChart1Options())
        chartInstance2.setOption(getPieChart2Options())
    }
}

const initVditor = async () => {
    await nextTick()
    const element = document.getElementById('vditor')
    if (element) {
        await Vditor.preview(element, md_content.value, {
            after: () => {
                console.log('Vditor preview rendered')
            }
        })
    } else {
        console.error('Vditor element not found')
    }
}

const handleResize = () => {
    chartInstance1?.resize()
    chartInstance2?.resize()
}

onMounted(async () => {
    initCharts()
    await initVditor()
    window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
    chartInstance1?.dispose()
    chartInstance2?.dispose()
    window.removeEventListener('resize', handleResize)
})
</script>

<template>
    <Template>
        <div class="container mx-auto px-6">
            <!-- 图表容器 -->
            <div class="grid grid-cols-2 gap-6 mb-6">
                <div
                    ref="chart1"
                    class="h-96 shadow-lg rounded-lg bg-white"
                ></div>
                <div
                    ref="chart2"
                    class="h-96 shadow-lg rounded-lg bg-white"
                ></div>
            </div>
            <!-- Vditor容器 -->
            <div class="shadow-lg rounded-lg bg-white p-4 mb-6">
                <div id="vditor"></div>
            </div>
            <div class="shadow-lg rounded-lg bg-white p-4 mb-6">
                <div class="font-bold text-2xl mb-2">
                    习题中心
                </div>
                <Divider class="mb-2"></Divider>
                <div class="text-base text-gray-900">

                </div>
            </div>
            <div class="shadow-lg rounded-lg bg-white p-4 mb-6">
                <div class="font-bold text-2xl mb-2">
                    相关资源
                </div>
                <Divider class="mb-2"></Divider>
            </div>
        </div>
    </Template>
</template>