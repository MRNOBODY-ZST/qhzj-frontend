<template>
    <div>
        <h3 class="text-base font-semibold leading-6 text-gray-900">
            在过去的{{ parameters.dateRange }}天中 . . .
        </h3>

        <dl class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div
                v-for="item in stats"
                :key="item.id"
                class="relative overflow-hidden rounded-lg bg-white px-4 pb-12 pt-5 shadow sm:px-6 sm:pt-6"
            >
                <dt>
                    <div class="absolute rounded-md bg-blue-500 p-3">
                        <component :is="item.icon" class="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                    <p class="ml-16 truncate text-sm font-medium text-gray-500">{{ item.name }}</p>
                </dt>
                <dd class="ml-16 flex items-baseline pb-6 sm:pb-7">
                    <p class="text-2xl font-semibold text-gray-900">{{ item.stat }}</p>
                    <p
                        :class="[
              item.changeType === 'increase' ? 'text-green-600' : 'text-red-600',
              'ml-2 flex items-baseline text-sm font-semibold'
            ]"
                    >
                        <ArrowUpIcon
                            v-if="item.changeType === 'increase'"
                            class="h-5 w-5 flex-shrink-0 self-center text-green-500"
                            aria-hidden="true"
                        />
                        <ArrowDownIcon
                            v-else
                            class="h-5 w-5 flex-shrink-0 self-center text-red-500"
                            aria-hidden="true"
                        />
                        <span class="sr-only">
              {{ item.changeType === 'increase' ? 'Increased' : 'Decreased' }} by
            </span>
                        {{ item.change }}
                    </p>
                    <div class="absolute inset-x-0 bottom-0 bg-gray-50 px-4 py-4 sm:px-6">
                        <div class="text-sm">
                            <a href="#" class="text-blue-600 hover:text-blue-500 font-bold"
                            >查看详情<span class="sr-only"> {{ item.name }} </span></a
                            >
                        </div>
                    </div>
                </dd>
            </div>
        </dl>

        <!-- 成绩趋势图 -->
        <div class="mt-5 rounded-lg bg-white shadow">
            <div class="px-4 py-5 sm:p-6">
                <div class="flex justify-between items-center mb-4">
                    <h4 class="text-base font-semibold leading-6 text-gray-900">成绩趋势</h4>
                    <div class="flex gap-4">
            <span class="flex items-center">
              <span class="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
              <span class="text-sm text-gray-600">个人成绩</span>
            </span>
                        <span class="flex items-center">
              <span class="w-3 h-3 bg-gray-400 rounded-full mr-2"></span>
              <span class="text-sm text-gray-600">班级平均</span>
            </span>
                    </div>
                </div>
                <div class="h-[300px]" ref="chartRef"></div>
            </div>
        </div>

        <!-- 作业和课程信息 -->
        <div class="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <!-- 作业截止时间 -->
            <div class="rounded-lg bg-white shadow">
                <div class="px-4 py-5 sm:p-6">
                    <h4 class="text-base font-semibold leading-6 text-gray-900 mb-4">近期作业</h4>
                    <div class="space-y-4">
                        <div v-for="homework in homeworks" :key="homework.id" class="flex items-center justify-between border-b pb-3">
                            <div>
                                <h5 class="text-sm font-medium text-gray-900">{{ homework.title }}</h5>
                                <p class="text-sm text-gray-500">{{ homework.course }}</p>
                            </div>
                            <div class="text-right">
                                <p :class="[
                  'text-sm font-medium',
                  homework.daysLeft <= 1 ? 'text-red-600' :
                  homework.daysLeft <= 3 ? 'text-yellow-600' : 'text-green-600'
                ]">
                                    {{ homework.daysLeft }}天后截止
                                </p>
                                <p class="text-sm text-gray-500">{{ homework.deadline }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 课程信息 -->
            <div class="rounded-lg bg-white shadow">
                <div class="px-4 py-5 sm:p-6">
                    <h4 class="text-base font-semibold leading-6 text-gray-900 mb-4">今日课程</h4>
                    <div class="space-y-4">
                        <div v-for="course in todayCourses" :key="course.id"
                             class="flex items-center justify-between border-b pb-3">
                            <div class="flex items-center">
                                <div :class="[
                  'w-2 h-2 rounded-full mr-3',
                  course.status === 'ongoing' ? 'bg-green-500' :
                  course.status === 'upcoming' ? 'bg-blue-500' : 'bg-gray-400'
                ]"></div>
                                <div>
                                    <h5 class="text-sm font-medium text-gray-900">{{ course.name }}</h5>
                                    <p class="text-sm text-gray-500">{{ course.teacher }}</p>
                                </div>
                            </div>
                            <div class="text-right">
                                <p class="text-sm font-medium text-gray-900">{{ course.time }}</p>
                                <p class="text-sm text-gray-500">{{ course.location }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/vue/20/solid'
import {
    ClipboardDocumentCheckIcon,
    BookOpenIcon,
    PencilSquareIcon
} from '@heroicons/vue/24/outline'
import * as echarts from 'echarts'

interface Props {
    dateRange?: number
    homeworkPercentage?: number
    examPercentage?: number
    averageScore?: number
}

const parameters = withDefaults(defineProps<Props>(), {
    dateRange: 30,
    homeworkPercentage: 0.8,
    examPercentage: 0.9,
    averageScore: 90
})

// 模拟作业数据
const homeworks = [
    {
        id: 1,
        title: '第三章习题',
        course: '高等数学',
        deadline: '2024-11-15 23:59',
        daysLeft: 2
    },
    {
        id: 2,
        title: '实验报告',
        course: '物理实验',
        deadline: '2024-11-18 23:59',
        daysLeft: 5
    },
    {
        id: 3,
        title: '项目设计',
        course: '程序设计基础',
        deadline: '2024-11-20 23:59',
        daysLeft: 7
    }
]

// 模拟课程数据
const todayCourses = [
    {
        id: 1,
        name: '高等数学',
        teacher: '张虹',
        time: '08:00 - 09:40',
        location: '教学楼2A-301',
        status: 'completed'
    },
    {
        id: 2,
        name: '程序设计基础',
        teacher: '李文敏',
        time: '10:00 - 11:40',
        location: '教学楼3B-205',
        status: 'ongoing'
    },
    {
        id: 3,
        name: '物理实验',
        teacher: '王佳伟',
        time: '14:00 - 15:40',
        location: '教学楼1B-103',
        status: 'upcoming'
    }
]

const stats = [
    {
        id: 1,
        name: '作业完成率',
        stat: `${(parameters.homeworkPercentage * 100).toFixed(2)}%`,
        icon: PencilSquareIcon,
        change: '12.5%',
        changeType: 'increase'
    },
    {
        id: 2,
        name: '考试通过率',
        stat: `${(parameters.examPercentage * 100).toFixed(2)}%`,
        icon: ClipboardDocumentCheckIcon,
        change: '5.4%',
        changeType: 'increase'
    },
    {
        id: 3,
        name: '平均分',
        stat: `${parameters.averageScore}`,
        icon: BookOpenIcon,
        change: '3.2%',
        changeType: 'decrease'
    }
]

// Chart related code
const chartRef = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null

const generateScoreData = () => {
    const result = []
    const baseDate = new Date('2024-10-13')

    for (let i = 0; i < 30; i++) {
        const currentDate = new Date(baseDate)
        currentDate.setDate(baseDate.getDate() + i)
        const dateStr = `${currentDate.getMonth() + 1}/${currentDate.getDate()}`

        result.push({
            date: dateStr,
            personalScore: Math.round(parameters.averageScore + (Math.random() * 10 - 5)),
            classAverage: Math.round(parameters.averageScore - 2 + (Math.random() * 6 - 3))
        })
    }

    return result
}

const initChart = () => {
    if (!chartRef.value) return

    chart = echarts.init(chartRef.value)
    const scoreData = generateScoreData()

    const option: echarts.EChartsOption = {
        tooltip: {
            trigger: 'axis',
            formatter: function (params: any) {
                const date = params[0].name
                const personal = params[0].value
                const classAvg = params[1].value
                return `${date}<br/>
                个人成绩: ${personal}分<br/>
                班级平均: ${classAvg}分`
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: scoreData.map(item => item.date),
            axisLine: {
                lineStyle: {
                    color: '#d1d5db'
                }
            },
            axisTick: {
                show: false
            }
        },
        yAxis: {
            type: 'value',
            min: Math.max(60, Math.floor(parameters.averageScore - 20)),
            max: Math.min(100, Math.ceil(parameters.averageScore + 20)),
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                    color: '#e5e7eb'
                }
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            }
        },
        series: [
            {
                name: '个人成绩',
                type: 'line',
                data: scoreData.map(item => item.personalScore),
                smooth: true,
                symbolSize: 6,
                lineStyle: {
                    color: '#3b82f6',
                    width: 3
                },
                itemStyle: {
                    color: '#3b82f6',
                    borderWidth: 2,
                    borderColor: '#ffffff'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0,
                            color: 'rgba(59, 130, 246, 0.2)'
                        }, {
                            offset: 1,
                            color: 'rgba(59, 130, 246, 0)'
                        }]
                    }
                }
            },
            {
                name: '班级平均',
                type: 'line',
                data: scoreData.map(item => item.classAverage),
                smooth: true,
                symbolSize: 6,
                lineStyle: {
                    color: '#9ca3af',
                    width: 2
                },
                itemStyle: {
                    color: '#9ca3af',
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }
            }
        ]
    }

    chart.setOption(option)
}

// 监听窗口大小变化
const handleResize = () => {
    chart?.resize()
}

onMounted(() => {
    initChart()
    window.addEventListener('resize', handleResize)
})

// 监听属性变化，更新图表
watch(
    () => parameters.averageScore,
    () => {
        initChart()
    }
)

// 组件卸载时清理
const onUnmounted = () => {
    window.removeEventListener('resize', handleResize)
    chart?.dispose()
}
</script>