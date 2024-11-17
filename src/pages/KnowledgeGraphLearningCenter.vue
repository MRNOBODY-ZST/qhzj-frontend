<script lang="ts" setup>
import Template from '@/components/Template.vue'
import * as echarts from 'echarts'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import 'vditor/dist/index.css'
import Vditor from 'vditor'
import Divider from '@/components/Divider.vue'
import FileGridList, { type File } from '@/components/FileGridList.vue'
import axios from 'axios'
import { useUserStore } from '@/stores/userStore'

// Chart refs with proper typing
const chart1 = ref<HTMLElement | null>(null)
const chart2 = ref<HTMLElement | null>(null)
let chartInstance1: echarts.ECharts | null = null
let chartInstance2: echarts.ECharts | null = null

const userStore = useUserStore()

let files = ref<File[]>([])

const fetchFiles = async () => {
    const response = await axios.get(
        'http://localhost:8080/api/cloudStorage/all',
        {
            headers: {
                Authorization: userStore.token
            }
        }
    )
    files.value = response.data.data
}

fetchFiles()
console.log(files.value)

// Vditor preview element ref
const md_content = ref<string>(
    '# 5G 系统关键技术概述 - 多天线技术 (MIMO)\n' +
        '\n' +
        '## 什么是 MIMO？\n' +
        '\n' +
        'MIMO（Multiple Input Multiple Output）是一种多输入多输出技术，旨在通过在无线通信系统的发射端和接收端采用多副天线，结合先进的信号处理技术，以提高信道容量和频谱利用率或数据传输质量。MIMO 技术被广泛应用于现代移动通信中，如 LTE、5G 系统中，能够有效地提高通信性能。\n' +
        '\n' +
        '## 多天线技术的优势\n' +
        '\n' +
        '- **提高信道容量**：在多个天线上分别发送多个数据流，可以利用多径衰落的特性，在不增加带宽和发送功率的情况下，显著提高信道容量和频谱利用率。\n' +
        '- **增强通信质量**：通过发送分集，可以避免单个信道的衰弱对整个通信链路的影响，从而提高通信的可靠性和覆盖效果。\n' +
        '- **波束赋形**：通过调整不同天线的发射信号的振幅和相位，集中能量在特定方向上，形成波束，从而提高信干噪比，提升系统容量和通信质量。\n' +
        '\n' +
        '## 多天线技术分类\n' +
        '\n' +
        '### 1. 波束赋形（Beamforming）\n' +
        '波束赋形是通过天线阵元之间的相位调整来形成定向波束，以提高信噪比并增强覆盖。通过波束赋形，可以实现能量集中，尤其适用于提升边缘用户的通信质量。\n' +
        '\n' +
        '- **单流波束赋形**：单个数据流通过波束赋形技术传输，提高小区边缘用户的覆盖。\n' +
        '- **双流波束赋形**：结合波束赋形和空间复用技术，既能提高小区边缘用户的覆盖，也能提升小区中心用户的吞吐量。\n' +
        '\n' +
        '### 2. 空间复用（Spatial Multiplexing）\n' +
        '空间复用技术是利用多个相互独立的空间信道来传递不同的数据流，从而显著提高数据的峰值传输速率。\n' +
        '\n' +
        '- **SU-MIMO（Single User MIMO）**：单用户多输入多输出，用于提高单个用户的数据传输率。\n' +
        '- **MU-MIMO（Multi User MIMO）**：多用户多输入多输出，基站可以同时服务多个用户，提高整体系统容量。\n' +
        '\n' +
        '![](http://localhost:9001/api/v1/download-shared-object/aHR0cDovLzEyNy4wLjAuMTo5MDAwL2Nsb3VkLXN0b3JhZ2UvJUU1JUJFJUFFJUU0JUJGJUExJUU1JTlCJUJFJUU3JTg5JTg3XzIwMjQxMTEzMTgzMDU5LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPU9RR1ZQUlo4TktHSTBIV1dHU0FBJTJGMjAyNDExMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjQxMTEzVDEwMzIyM1omWC1BbXotRXhwaXJlcz00MzIwMCZYLUFtei1TZWN1cml0eS1Ub2tlbj1leUpoYkdjaU9pSklVelV4TWlJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaFkyTmxjM05MWlhraU9pSlBVVWRXVUZKYU9FNUxSMGt3U0ZkWFIxTkJRU0lzSW1WNGNDSTZNVGN6TVRVek56RXlNQ3dpY0dGeVpXNTBJam9pWVdSdGFXNGlmUS55MDFUb3dzcHNHenFFUl9KaGVscWpFcFlQUFlTaG5iWmR0eWVzNjBHNVQ4LU9RV3p1V2lXRkxscEZIdGg1dEdzdmc4LWF1dmhTUUNzMXBoSVg4SjB3QSZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmdmVyc2lvbklkPW51bGwmWC1BbXotU2lnbmF0dXJlPWYxMWMwYmEyMTkzZWYwNDYwNDc1NzMzYTllN2ZjYjE2ZDQwODc3ZmU3YjNkMGVhNTQwZTM5MTJmNDcwMTIwZmU)' +
        '\n' +
        '![](http://localhost:9001/api/v1/download-shared-object/aHR0cDovLzEyNy4wLjAuMTo5MDAwL2Nsb3VkLXN0b3JhZ2UvJUU1JUJFJUFFJUU0JUJGJUExJUU1JTlCJUJFJUU3JTg5JTg3XzIwMjQxMTEzMTgzMTA5LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPU9RR1ZQUlo4TktHSTBIV1dHU0FBJTJGMjAyNDExMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjQxMTEzVDEwMzUyNVomWC1BbXotRXhwaXJlcz00MzIwMCZYLUFtei1TZWN1cml0eS1Ub2tlbj1leUpoYkdjaU9pSklVelV4TWlJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaFkyTmxjM05MWlhraU9pSlBVVWRXVUZKYU9FNUxSMGt3U0ZkWFIxTkJRU0lzSW1WNGNDSTZNVGN6TVRVek56RXlNQ3dpY0dGeVpXNTBJam9pWVdSdGFXNGlmUS55MDFUb3dzcHNHenFFUl9KaGVscWpFcFlQUFlTaG5iWmR0eWVzNjBHNVQ4LU9RV3p1V2lXRkxscEZIdGg1dEdzdmc4LWF1dmhTUUNzMXBoSVg4SjB3QSZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmdmVyc2lvbklkPW51bGwmWC1BbXotU2lnbmF0dXJlPTVmYzg2NTMwOWQxY2VkYmQxMTFhNWJiNTA0ZjVjYzdhNGU5NTk3YWJkN2FlZTQ5OThlODU4MGUzMDc2YWIzYjc)' +
        '\n' +
        '### 3. 分集增益（Diversity Gain）\n' +
        '- **发送分集**：通过多个天线发射同一个数据流，可以提高通信的可靠性，减少单个信道衰落的影响。\n' +
        '- **STBC（空间时间分组码）和 SFBC（空间频率分组码）**：这些编码技术被用来提高系统的可靠性，特别是在信道质量变化较大的场景中。\n' +
        '\n' +
        '## 波束赋形的原理与应用\n' +
        '\n' +
        '波束赋形通过天线阵元之间的干涉原理，使能量集中于特定方向上，从而实现更高的覆盖和更好的通信质量。\n' +
        '\n' +
        '- **增强覆盖**：波束赋形可以有效增强小区的覆盖，尤其是小区边缘用户的信号接收效果。\n' +
        '- **提高系统容量**：波束赋形还可以通过信号的定向传输减少相邻小区之间的干扰，从而提高整体系统容量。\n' +
        '\n' +
        '## MIMO 在 TD-LTE 中的应用\n' +
        '\n' +
        '在 TD-LTE 系统中，MIMO 技术被广泛应用于 PDSCH（物理下行共享信道）的传输方案中，以提高系统容量和用户体验。\n' +
        '\n' +
        '- **TM1（单天线端口传输）**：适用于各种场景，使用最简单的单天线端口传输方案。\n' +
        '- **TM2（发送分集）**：用于增强小区覆盖，支持两种天线配置（2TX、4TX）。\n' +
        '- **TM3（开环空间复用）**：适用于高速移动场景，提高小区的平均频谱效率和峰值速率。\n' +
        '- **TM4（闭环空间复用）**：适用于低速移动场景，通过反馈预编码矩阵信息来提高频谱效率。\n' +
        '- **TM5（多用户 MIMO）**：适用于每个用户单层传输，提高小区的频谱效率。\n' +
        '- **TM6（闭环 RANK=1 的预编码）**：用于提高小区边缘用户的覆盖，支持单流传输。\n' +
        '- **TM7 和 TM8（单流与双流波束赋形）**：基于专用导频的非码本波束赋形，既提高覆盖，也提升小区中心用户的吞吐量。\n' +
        '\n' +
        '## 结论\n' +
        '\n' +
        'MIMO 作为多天线技术的核心，是 5G 及现代移动通信系统中的重要组成部分。通过多种传输方式，如波束赋形、空间复用和发送分集，MIMO 技术能够有效地提高系统容量、覆盖和通信质量。随着 5G 网络的不断普及和 6G 技术的逐步研发，MIMO 技术也将在未来的通信系统中扮演越来越重要的角色。\n' +
        '\n'
)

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
            <!--            <div class="shadow-lg rounded-lg bg-white p-4 mb-6">-->
            <!--                <div class="font-bold text-2xl mb-2">习题中心</div>-->
            <!--                <Divider class="mb-2"></Divider>-->
            <!--                <div class="text-base text-gray-900"></div>-->
            <!--            </div>-->
            <div class="shadow-lg rounded-lg bg-white p-4 mb-6">
                <div class="font-bold text-2xl mb-2">相关资源</div>
                <Divider class="mb-2"></Divider>
                <FileGridList :files="files"></FileGridList>
            </div>
        </div>
    </Template>
</template>
