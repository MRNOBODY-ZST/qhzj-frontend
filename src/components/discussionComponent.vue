<template>
    <div class="space-y-4">
        <div class="flex justify-between items-center">
            <h2 class="text-2xl font-bold leading-7 text-gray-900">讨论区</h2>
            <a
                href="discussion/createDiscussion"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
                发布新的讨论
            </a>
        </div>
        <ul role="list" class="space-y-4">
            <li
                v-for="discussion in discussions"
                :key="discussion.id"
                class="bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden rounded-md"
            >
                <div class="px-6 py-5">
                    <div class="flex items-center justify-between">
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center space-x-3">
                                <div
                                    :class="[
                                        !discussion.isOpen
                                            ? 'bg-green-500'
                                            : 'bg-purple-500',
                                        'h-2 w-2 rounded-full flex-shrink-0'
                                    ]"
                                ></div>
                                <h3
                                    class="text-base font-semibold text-gray-900 truncate pr-2"
                                >
                                    <a
                                        :href="`./discussion/${discussion.id}`"
                                        class="hover:text-blue-600 transition-colors duration-200"
                                    >
                                        {{ discussion.title }}
                                    </a>
                                </h3>
                            </div>
                            <div
                                class="mt-1 flex items-center gap-x-2 text-xs text-gray-500"
                            >
                                <p>
                                    <a
                                        :href="`./user/${discussion.userId}`"
                                        class="hover:underline"
                                    >
                                        用户 {{ discussion.userId }}
                                    </a>
                                </p>
                                <svg
                                    viewBox="0 0 2 2"
                                    class="h-0.5 w-0.5 fill-current"
                                >
                                    <circle cx="1" cy="1" r="1" />
                                </svg>
                                <p>
                                    <time :dateTime="discussion.createTime">
                                        {{
                                            formatDateTime(
                                                discussion.createTime
                                            )
                                        }}
                                    </time>
                                </p>
                            </div>
                        </div>
                        <div class="ml-4 flex-shrink-0">
                            <span
                                :class="[
                                    !discussion.isOpen
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-purple-100 text-purple-800',
                                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize'
                                ]"
                            >
                                {{ !discussion.isOpen ? 'open' : 'closed' }}
                            </span>
                        </div>
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
interface Discussion {
    id: number
    userId: string
    title: string
    content: string
    createTime: string
    updateTime: string
    isOpen: boolean
    showDetails?: boolean
}

interface Props {
    discussions: Discussion[]
}

const props = defineProps<Props>()

const formatDateTime = (dateString: string | null): string => {
    if (!dateString) return '日期未知'

    try {
        // 处理后端返回的日期字符串
        const date = new Date(dateString.replace(' ', 'T'))
        if (isNaN(date.getTime())) {
            return '无效日期'
        }

        return new Intl.DateTimeFormat('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }).format(date)
    } catch (error) {
        console.error('日期解析错误:', error)
        return '日期错误'
    }
}
</script>

<style scoped>
/* 如果需要，可以在这里添加组件特定的样式 */
</style>