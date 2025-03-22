<template>
    <Template>
        <div class="p-5">
            <div class="flex items-center mb-8 -mt-10">
                <span class="text-xl font-bold">考试中心</span>
                <div class="flex items-center ml-auto space-x-4">
                    <div class="flex space-x-2">
                        <button
                            v-for="tab in tabs"
                            :key="tab"
                            :class="[
                                'px-3 py-1 border border-gray-300 rounded-md',
                                {
                                    'bg-blue-400 text-white': activeTab === tab,
                                    'hover:bg-gray-100': activeTab !== tab
                                }
                            ]"
                            @click="setActiveTab(tab)"
                        >
                            {{ tab }}
                        </button>
                    </div>
                    <div class="relative">
                        <input
                            class="w-40 h-9 pl-10 pr-3 rounded-md border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none"
                            placeholder="查询考试"
                        />
                        <MagnifyingGlassIcon
                            class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                            aria-hidden="true"
                        />
                    </div>
                </div>
            </div>
            <TaskList :projects="projects" :buttons="buttons" class="mt-6" />
            <div class="flex justify-center mt-5 space-x-3">
                <button
                    :disabled="currentPage === 1"
                    @click="goToPage(currentPage - 1)"
                    class="px-3 py-1 rounded-md text-gray-500 bg-white hover:bg-gray-200 disabled:cursor-not-allowed transition-colors duration-300"
                >
                    &lt;
                </button>
                <button
                    v-for="page in pages"
                    :key="page"
                    :class="[
                        'px-4 py-2 rounded-md transition-colors duration-300',
                        {
                            'bg-blue-100 text-blue-600': currentPage === page,
                            'text-gray-500 hover:bg-gray-200':
                                currentPage !== page
                        }
                    ]"
                    @click="goToPage(page)"
                >
                    {{ page }}
                </button>
                <button
                    :disabled="currentPage === totalPages"
                    @click="goToPage(currentPage + 1)"
                    class="px-3 py-1 rounded-md text-gray-500 bg-white hover:bg-gray-200 disabled:cursor-not-allowed transition-colors duration-300"
                >
                    &gt;
                </button>
            </div>
        </div>
    </Template>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Template from '@/components/Template.vue'
import TaskList from '@/components/TaskList.vue'
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'

const tabs = ref<string[]>(['全部', '未完成', '暂缓', '完成'])
const activeTab = ref<string>('全部')

const setActiveTab = (tab: string) => {
    activeTab.value = tab
}

type Status = '完成' | '未完成' | '暂缓'

interface Project {
    id: number
    name: string
    href: string
    status: Status
    course: string
    createdBy: string
    dueDate: string
    dueDateTime: string
    daysLeft?: number
}

interface Button {
    name: string
    href: string
}

const buttons: Button[] = [
    { name: '查看', href: '#' },
    { name: '提交', href: '#' }
]

const calculateDaysLeft = (dueDateTime: string): number => {
    const due = new Date(dueDateTime)
    const now = new Date()
    return Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
}

const projects: Project[] = [
    {
        id: 1,
        name: '第三章习题',
        href: '#',
        status: '未完成',
        course: '高等数学',
        createdBy: '张虹',
        dueDate: '2024年11月15日',
        dueDateTime: '2024-11-15T23:59:00Z',
        daysLeft: 2
    },
    {
        id: 2,
        name: '实验报告',
        href: '#',
        course: '物理实验',
        status: '未完成',
        createdBy: '王佳伟',
        dueDate: '2024年11月18日',
        dueDateTime: '2024-11-18T23:59:00Z',
        daysLeft: 5
    },
    {
        id: 3,
        name: '项目设计',
        href: '#',
        course: '程序设计基础',
        status: '暂缓',
        createdBy: '李文敏',
        dueDate: '2024年11月20日',
        dueDateTime: '2024-11-20T23:59:00Z',
        daysLeft: 7
    },
    {
        id: 4,
        name: '期中作业',
        href: '#',
        course: '高等数学',
        status: '完成',
        createdBy: '张虹',
        dueDate: '2024年11月10日',
        dueDateTime: '2024-11-10T23:59:00Z',
        daysLeft: -3
    }
]

const sortedProjects = computed(() => {
    return [...projects].sort((a, b) => {
        if (a.status === '未完成' && b.status !== '未完成') return -1
        if (a.status !== '未完成' && b.status === '未完成') return 1
        return (
            new Date(a.dueDateTime).getTime() -
            new Date(b.dueDateTime).getTime()
        )
    })
})

const currentPage = ref(1)
const totalPages = ref(5)

const pages = computed(() => {
    const total = totalPages.value
    const startPage = Math.max(1, currentPage.value - 2)
    const endPage = Math.min(total, currentPage.value + 2)

    const pageNumbers = []
    for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i)
    }

    return pageNumbers
})

const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page
    }
}
</script>
