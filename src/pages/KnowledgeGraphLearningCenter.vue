<script setup lang="ts">
import Template from '@/components/Template.vue'
import * as echarts from 'echarts'
import { ref, onMounted, onUnmounted, watch } from 'vue'

const chart1 = ref<HTMLElement | null>(null)
const chart2 = ref<HTMLElement | null>(null)
let chartInstance1: echarts.ECharts | null = null
let chartInstance2: echarts.ECharts | null = null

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

const handleResize = () => {
    chartInstance1?.resize()
    chartInstance2?.resize()
}

onMounted(() => {
    initCharts()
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
        <div class="px-6">
            <div class="flex gap-6">
                <div
                    ref="chart1"
                    class="flex-1 h-96 shadow-lg rounded-lg bg-white"
                ></div>
                <div
                    ref="chart2"
                    class="flex-1 h-96 shadow-lg rounded-lg bg-white"
                ></div>
            </div>
        </div>
    </Template>
</template>

<style scoped>
</style>