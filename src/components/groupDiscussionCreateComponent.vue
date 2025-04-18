<template>
    <div class="bg-white">
        <!-- 成功提示 -->
        <div
            v-if="showSuccess"
            class="fixed top-4 right-4 rounded-md bg-green-50 p-4 z-50"
        >
            <div class="flex">
                <div class="flex-shrink-0">
                    <CheckCircleIcon
                        class="h-5 w-5 text-green-400"
                        aria-hidden="true"
                    />
                </div>
                <div class="ml-3">
                    <p class="text-sm font-medium text-green-800">创建成功</p>
                </div>
                <div class="ml-auto pl-3">
                    <div class="-mx-1.5 -my-1.5">
                        <button
                            type="button"
                            @click="showSuccess = false"
                            class="inline-flex rounded-md bg-green-50 p-1.5 text-green-500 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:ring-offset-green-50"
                        >
                            <span class="sr-only">关闭</span>
                            <XMarkIcon class="h-5 w-5" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 主要内容 -->
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-3xl">
                <!-- 标题区域 -->
                <div class="px-4 sm:px-0">
                    <h1 class="text-2xl font-semibold leading-7 text-gray-900">
                        新建讨论组
                    </h1>
                    <p class="mt-1 text-sm leading-6 text-gray-600">
                        在这里创建一个新的讨论组
                    </p>
                </div>

                <!-- 错误提示 -->
                <div v-if="error" class="mt-4 rounded-md bg-red-50 p-4">
                    <div class="flex">
                        <div class="flex-shrink-0">
                            <XCircleIcon
                                class="h-5 w-5 text-red-400"
                                aria-hidden="true"
                            />
                        </div>
                        <div class="ml-3">
                            <h3 class="text-sm font-medium text-red-800">
                                {{ error }}
                            </h3>
                        </div>
                    </div>
                </div>

                <form @submit.prevent="submitForm" class="mt-6 space-y-8">
                    <div class="grid grid-cols-1 gap-x-8 gap-y-6">
                        <!-- 组名输入 -->
                        <div>
                            <label
                                for="title"
                                class="block text-sm font-medium leading-6 text-gray-900"
                            >
                                组名
                            </label>
                            <div class="mt-2">
                                <input
                                    type="text"
                                    id="title"
                                    v-model="form.title"
                                    required
                                    class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                    placeholder="请输入讨论组组名"
                                />
                            </div>
                        </div>

                        <!-- 上传小组头像 -->
                        <div>
                            <label
                                class="block text-sm font-medium leading-6 text-gray-900"
                            >
                                小组头像
                            </label>
                            <div class="mt-2">
                                <input
                                    type="file"
                                    @change="handleAvatarUpload"
                                    accept="image/*"
                                    class="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                            </div>
                        </div>

                        <!-- 内容编辑器 -->
                        <div>
                            <label
                                for="content"
                                class="block text-sm font-medium leading-6 text-gray-900"
                            >
                                介绍
                            </label>
                            <div class="mt-2">
                                <div
                                    id="vditor"
                                    class="w-full rounded-md overflow-hidden"
                                ></div>
                            </div>
                        </div>
                    </div>

                    <!-- 按钮组 -->
                    <div class="mt-8 flex justify-end gap-x-4">
                        <button
                            type="button"
                            @click="handleCancel"
                            class="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                        >
                            取消
                        </button>
                        <button
                            type="submit"
                            :disabled="isSubmitting"
                            class="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed"
                        >
                            {{ isSubmitting ? '创建中...' : '创建讨论组' }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, onUnmounted, ref } from 'vue'
import Vditor from 'vditor'
import 'vditor/dist/index.css'
import { useRouter } from 'vue-router'
import {
    CheckCircleIcon,
    XMarkIcon,
    XCircleIcon
} from '@heroicons/vue/20/solid'

interface Props {
    isOpen: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['close', 'submit'])
const router = useRouter()

const error = ref('')
const vditor = ref<Vditor | null>(null)
const isSubmitting = ref(false)
const showSuccess = ref(false)
const avatarFile = ref<File | null>(null)

const form = reactive({
    title: '',
    content: ''
})

const handleAvatarUpload = (event: Event) => {
    const target = event.target as HTMLInputElement
    if (target.files && target.files[0]) {
        avatarFile.value = target.files[0]
    }
}

const handleCancel = () => {
    if (form.title.trim() || (vditor.value && vditor.value.getValue().trim())) {
        if (window.confirm('确定要取消编辑吗？已输入的内容将会丢失。')) {
            resetForm()
            emit('close')
            router.push('/discussion')
        }
    } else {
        emit('close')
        router.push('/discussion')
    }
}

const resetForm = () => {
    form.title = ''
    if (vditor.value) {
        vditor.value.setValue('')
    }
    error.value = ''
    avatarFile.value = null
}

onMounted(() => {
    vditor.value = new Vditor('vditor', {
        height: 400,
        mode: 'ir',
        placeholder: '请输入内容...',
        toolbar: [
            'emoji',
            'headings',
            'bold',
            'italic',
            'strike',
            'link',
            '|',
            'list',
            'ordered-list',
            'check',
            'outdent',
            'indent',
            '|',
            'quote',
            'line',
            'code',
            'inline-code',
            '|',
            'upload',
            'table',
            '|',
            'undo',
            'redo',
            '|',
            'fullscreen',
            'preview'
        ],
        after: () => {
            document.getElementById('title')?.focus()
        }
    })
})

const submitForm = async () => {
    if (!form.title.trim()) {
        error.value = '请输入组名'
        return
    }

    if (!vditor.value) {
        error.value = '编辑器未初始化'
        return
    }

    const content = vditor.value.getValue().trim()
    if (!content) {
        error.value = '请输入介绍'
        return
    }

    isSubmitting.value = true
    error.value = ''

    try {
        await emit('submit', {
            title: form.title.trim(),
            content: content,
            avatar: avatarFile.value
        })

        showSuccess.value = true
        setTimeout(() => {
            resetForm()
            emit('close')
            router.push('/discussion')
        }, 1500)
    } catch (err) {
        error.value = '创建失败，请稍后重试'
        console.error('Submit error:', err)
    } finally {
        isSubmitting.value = false
    }
}

onUnmounted(() => {
    if (vditor.value) {
        vditor.value.destroy()
    }
})

const handleEscKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
        handleCancel()
    }
}

onMounted(() => {
    window.addEventListener('keydown', handleEscKey)
})

onUnmounted(() => {
    window.removeEventListener('keydown', handleEscKey)
})
</script>