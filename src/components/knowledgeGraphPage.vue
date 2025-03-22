<template>
    <TemplatePage>
        <h1 style="margin-top: -25px"><strong>知识点掌握进度:</strong></h1>
        <TransitionRoot as="template" :show="open">
            <Dialog class="relative z-10" @close="open = false">
                <div class="fixed inset-0" />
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
                                    class="pointer-events-auto w-screen max-w-sm pt-16"
                                >
                                    <div
                                        class="flex h-full flex-col overflow-y-scroll bg-white py-6 shadow-xl"
                                    >
                                        <div class="px-4 sm:px-6">
                                            <div
                                                class="flex items-start justify-between"
                                            >
                                                <DialogTitle
                                                    class="text-base font-semibold leading-6 text-gray-900"
                                                    >知识点名</DialogTitle
                                                >
                                                <div
                                                    class="ml-3 flex h-7 items-center"
                                                >
                                                    <button
                                                        type="button"
                                                        class="relative rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                                        @click="open = false"
                                                    >
                                                        <span
                                                            class="absolute -inset-2.5"
                                                        />
                                                        <span class="sr-only"
                                                            >Close panel</span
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
                                            class="relative mt-5 flex-1 sm:px-6"
                                        >
                                            <div
                                                class="w-[160px] h-[200px] flex justify-between"
                                            >
                                                         
                                                <Pie
                                                    :data="pieData1"
                                                    :options="pieOptions1"
                                                />
                                                         
                                                <Pie
                                                    :data="pieData2"
                                                    :options="pieOptions2"
                                                />
                                                       
                                            </div>
                                               
                                            <hr />

                                               
                                            <h2 style="margin-top: -14px">
                                                思政点:
                                            </h2>
                                               
                                            <div
                                                id="app"
                                                style="
                                                    display: flex;
                                                    align-items: center;
                                                    justify-content: space-between;
                                                    margin-top: -14px;
                                                    padding: 0 10px;
                                                "
                                            >
                                                <span>text</span>
                                                <div
                                                    style="
                                                        display: flex;
                                                        gap: 10px;
                                                    "
                                                >
                                                    <button
                                                        type="button"
                                                        id="yes"
                                                        :class="[
                                                            'rounded-full',
                                                            'px-4',
                                                            'py-1.5',
                                                            'text-sm',
                                                            'font-semibold',
                                                            'text-black',
                                                            'border',
                                                            'shadow-sm',
                                                            {
                                                                'bg-emerald-400':
                                                                    isActiveYes
                                                            }
                                                        ]"
                                                        @click="toggleYes"
                                                    >
                                                        是
                                                    </button>
                                                    <button
                                                        type="button"
                                                        id="no"
                                                        :class="[
                                                            'rounded-full',
                                                            'px-4',
                                                            'py-1.5',
                                                            'text-sm',
                                                            'font-semibold',
                                                            'text-black',
                                                            'border',
                                                            'shadow-sm',
                                                            {
                                                                'bg-red-500':
                                                                    isActiveNo
                                                            }
                                                        ]"
                                                        @click="toggleNo"
                                                    >
                                                        否
                                                    </button>
                                                </div>
                                            </div>

                                               
                                            <h2
                                                style="
                                                    margin-top: -4px;
                                                    margin-bottom: 10px;
                                                "
                                            >
                                                难度：
                                            </h2>
                                            <div
                                                class="text-center flex flex-wrap gap-2"
                                            >
                                                <div
                                                    v-for="(
                                                        item, index
                                                    ) in stats"
                                                    :key="item.name"
                                                    class="w-full sm:w-auto flex flex-col items-center justify-center overflow-hidden rounded-lg bg-white px-8 py-2 shadow mb-2"
                                                >
                                                    <div
                                                        class="text-sm font-medium text-gray-500"
                                                    >
                                                        {{ item.name }}
                                                    </div>
                                                    <div
                                                        class="text-lg font-semibold text-gray-900 mt-1"
                                                    >
                                                        {{ item.stat }}
                                                    </div>
                                                </div>
                                            </div>

                                               
                                            <h2 style="margin-top: -10px">
                                                实践点:
                                            </h2>
                                            <div style="height: 60px"></div>
                                            <hr />
                                               
                                            <div
                                                class="flex justify-center items-center"
                                                style="margin-top: -24px"
                                            >
                                                     
                                                <button
                                                    type="button"
                                                    class="rounded-lg bg-emerald-400 px-6 py-2 text-lg font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                                    @click="goTolearningCenter"
                                                >
                                                    知识点学习中心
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
    </TemplatePage>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios, { type AxiosRequestConfig, type AxiosResponse } from 'axios'
import TemplatePage from './templatePage.vue'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js'
import { Pie } from 'vue-chartjs'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import {
    Dialog,
    DialogPanel,
    DialogTitle,
    TransitionChild,
    TransitionRoot
} from '@headlessui/vue'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/20/solid'

// 注册 Chart.js 组件
ChartJS.register(ArcElement, Tooltip, Legend, Title)

// 响应式数据
const open = ref(true)
const isActiveYes = ref(false)
const isActiveNo = ref(false)

// userProgress响应式数据
const userProgress = ref<{
    courseID: string
    userID: string
    progress: number
} | null>(null)

// modifyUserProgress响应式数据
interface ModifyUserProgress {
    courseID: string
    userID: string
    progress: number
}
const modifyUserProgress = ref<ModifyUserProgress | null>(null)

// GraphResponse响应式数据
interface GraphResponse {
    courseID: string
    data: any
    status: number
    statusText: string
    headers: any
    config: any
}
const graphResponse = ref<GraphResponse | null>(null)

// craateNode 接口
interface postNode {
    id: number | null
    courseId: string
    content: string
    difficulty: string
    importance: number
    groupId: number
    type: number
}
// 响应式数据 postNode
const postNode = ref<postNode | null>(null)

// craateEdeg 接口
interface postEdge {
    id: number | null
    courseId: string
    content: string
    difficulty: string
    importance: number
    groupId: number
    type: number
}
const postEdge = ref<postNode | null>(null)

// 数据转换函数
const convertDataToPercentageValues = (dataArray: number[]) => {
    return dataArray.map((value) => value * 100)
}

// 饼图数据
const pieData1 = ref({
    labels: ['已完成', '待完成'],
    datasets: [
        {
            backgroundColor: ['rgb(144, 238, 170)', 'rgb(135,206,250)'],
            data: convertDataToPercentageValues([0.3, 0.7])
        }
    ]
})
const pieData2 = ref({
    labels: ['已完成', '待完成'],
    datasets: [
        {
            backgroundColor: ['rgb(144, 238, 170)', 'rgb(135,206,250)'],
            data: convertDataToPercentageValues([0.4, 0.6])
        }
    ]
})

// 饼图配置
const pieOptions1 = ref({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        title: {
            display: true,
            text: '个人进度',
            font: {
                size: 14,
                weight: 500
            },
            color: 'black'
        }
    }
})
const pieOptions2 = ref({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        title: {
            display: true,
            text: '班级进度',
            font: {
                size: 14,
                weight: 500
            },
            color: 'black'
        }
    }
})

// 统计数据
const stats = [
    { name: '入门', stat: '较易' },
    { name: '掌握', stat: '容易' },
    { name: '精通', stat: '较难' }
]

// API 请求配置
const getNode: AxiosRequestConfig = {
    method: 'get',
    url: '/api/course/knowledgeGraph/node?id=0',
    headers: {
        user: 'Apifox/1.0.0 (https://apifox.com)&#39;'
    }
}

const getEdge: AxiosRequestConfig = {
    method: 'get',
    url: '/api/course/knowledgeGraph/edge?id=1',
    headers: {
        user: 'Apifox/1.0.0 (https://apifox.com)&#39;'
    }
}

const getUserProgress: AxiosRequestConfig = {
    method: 'get',
    url: '/api/course/knowledgeGraph/userProgress?id=123',
    headers: {
        user: 'Apifox/1.0.0 (https://apifox.com)&#39;'
    }
}

const modifyUserProgressConfig: AxiosRequestConfig = {
    method: 'post',
    url: '/api/course/knowledgeGraph/userProgress',
    headers: {
        user: 'Apifox/1.0.0 (https://apifox.com)&#39;'
    }
}

// Graph API 请求配置
const postGraph: AxiosRequestConfig = {
    method: 'post',
    url: '/api/course/knowledgeGraph/graph?id=1848483086508179458',
    headers: {
        user: 'Apifox/1.0.0 (https://apifox.com)&#39;'
    }
}

// API 请求函数
const fetchData = () => axios(getNode)
const fetchEdgeData = () => axios(getEdge)
const fetchUserProgressData = () => axios(getUserProgress)
const modifyUserProgressRequest = () => axios(modifyUserProgressConfig)
const postGraphRequest = () => axios(postGraph)

// 获取 Node 数据的方法
async function getData() {
    try {
        const response: AxiosResponse = await fetchData()
        console.log('GET Response:', response.data)
    } catch (error) {
        console.error('GET Error:', error)
    }
}

// 获取 Edge 数据的方法
async function getEdgeData() {
    try {
        const response: AxiosResponse = await fetchEdgeData()
        console.log('GET Response:', response.data)
    } catch (error) {
        console.error('GET Error:', error)
    }
}

// 获取UserProgress数据的方法
async function getUserProgressData() {
    try {
        const response: AxiosResponse<{
            courseID: string
            userID: string
            progress: number
        }> = await fetchUserProgressData()
        userProgress.value = response.data
    } catch (error) {
        console.error('GET Error:', error)
    }
}

// modifyUserProgress数据的方法
async function modifyUserProgressData() {
    try {
        const response: AxiosResponse<ModifyUserProgress> =
            await modifyUserProgressRequest()
        modifyUserProgress.value = response.data
    } catch (error) {
        console.error('POST Error:', error)
    }
}

// 获取Graph数据的方法
async function getGraphData() {
    try {
        const response: AxiosResponse<GraphResponse> = await postGraphRequest()
        graphResponse.value = response.data
    } catch (error) {
        console.error('POST Error:', error)
    }
}

// 发送请求postNode
onMounted(async () => {
    try {
        const response: AxiosResponse<postNode> = await axios.post<postNode>(
            `/api/course/knowledgeGraph/node`,
            {
                id: null,
                courseId: '1848483086508179458',
                content: 'Java',
                difficulty: 'hard',
                importance: 1,
                groupId: 0,
                type: 0
            },
            {
                headers: {
                    user: "Apifox/1.0.0 (https://apifox.com)'",
                    'Content-Type': 'application/json'
                }
            }
        )
        postNode.value = response.data
    } catch (error) {
        console.error(error)
    }
})

// 发送请求postEdge
onMounted(async () => {
    try {
        const response: AxiosResponse<postEdge> = await axios.post<postEdge>(
            `/api/course/knowledgeGraph/edge`,
            {
                from: '1848736905166999553',
                to: '1849473040632967169',
                courseId: '1848483086508179458',
                groupId: '0',
                relationship: 'prior'
            },
            {
                headers: {
                    user: "Apifox/1.0.0 (https://apifox.com)'",
                    'Content-Type': 'application/json'
                }
            }
        )
        postEdge.value = response.data
    } catch (error) {
        console.error(error)
    }
})
// 使用onMounted生命周期钩子来在组件挂载后发送API请求
onMounted(() => {
    getData()
    getEdgeData()
    getUserProgressData()
    modifyUserProgressData()
    getGraphData() // 调用获取Graph数据的API
})
</script>

<script lang="ts">
export default {
    name: 'App',
    data() {
        return {
            isActiveYes: false,
            isActiveNo: false
        }
    },
    methods: {
        goTolearningCenter() {
            this.$router.push({ name: 'learningCenter' })
        },
        toggleYes() {
            this.isActiveNo = false
            this.isActiveYes = !this.isActiveYes
        },
        toggleNo() {
            this.isActiveYes = false
            this.isActiveNo = !this.isActiveNo
        }
    }
}
</script>
