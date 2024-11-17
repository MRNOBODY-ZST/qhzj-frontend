<!-- KnowledgeNodeModal.vue -->
<template>
    <TransitionRoot :show="isOpen" as="template">
        <Dialog as="div" class="relative z-50" @close="closeModal">
            <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0"
                enter-to="opacity-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100"
                leave-to="opacity-0"
            >
                <div class="fixed inset-0 bg-black/25" />
            </TransitionChild>

            <div class="fixed inset-0 overflow-y-auto">
                <div class="flex min-h-full items-center justify-center p-4">
                    <TransitionChild
                        as="template"
                        enter="duration-300 ease-out"
                        enter-from="opacity-0 scale-95"
                        enter-to="opacity-100 scale-100"
                        leave="duration-200 ease-in"
                        leave-from="opacity-100 scale-100"
                        leave-to="opacity-0 scale-95"
                    >
                        <DialogPanel class="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white shadow-xl transition-all">
                            <!-- Modal Header -->
                            <div class="border-b border-gray-200 px-6 py-4">
                                <DialogTitle as="h3" class="text-lg font-medium text-gray-900">
                                    知识点属性
                                </DialogTitle>
                            </div>

                            <!-- Modal Content -->
                            <div class="px-6 py-4">
                                <div class="space-y-4">
                                    <!-- 知识点名称 -->
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700">知识点名称</label>
                                        <input
                                            type="text"
                                            v-model="localNodeData.label"
                                            class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                            placeholder="输入知识点名称"
                                        />
                                    </div>

                                    <!-- 知识点属性 -->
                                    <div class="grid grid-cols-2 gap-4">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700">难度</label>
                                            <select
                                                v-model="localNodeData.difficulty"
                                                class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                            >
                                                <option value="易">易</option>
                                                <option value="中">中</option>
                                                <option value="难">难</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700">重要程度</label>
                                            <select
                                                v-model="localNodeData.importance"
                                                class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                            >
                                                <option value="是">是</option>
                                                <option value="否">否</option>
                                            </select>
                                        </div>
                                    </div>

                                    <!-- 组别 -->
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700">组别</label>
                                        <input
                                            type="number"
                                            v-model="localNodeData.group"
                                            class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                        />
                                    </div>

                                    <!-- 描述 -->
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700">描述</label>
                                        <textarea
                                            v-model="localNodeData.description"
                                            rows="3"
                                            class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                            placeholder="输入知识点描述"
                                        />
                                    </div>

                                    <!-- 操作按钮 -->
                                    <div class="flex space-x-3">
                                        <button
                                            @click="handleSave"
                                            class="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                                        >
                                            <PencilSquareIcon class="mr-2 h-4 w-4" />
                                            保存修改
                                        </button>
                                        <button
                                            @click="handleAddNode"
                                            class="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                                        >
                                            <PlusCircleIcon class="mr-2 h-4 w-4" />
                                            添加子节点
                                        </button>
                                        <button
                                            @click="handleDelete"
                                            class="inline-flex items-center rounded-md bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 shadow-sm ring-1 ring-inset ring-red-200 hover:bg-red-100"
                                        >
                                            <TrashIcon class="mr-2 h-4 w-4" />
                                            删除
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Modal Footer -->
                            <div class="bg-gray-50 px-6 py-4 flex justify-end">
                                <button
                                    @click="closeModal"
                                    class="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
                                >
                                    关闭
                                </button>
                            </div>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import {
    Dialog,
    DialogPanel,
    DialogTitle,
    TransitionChild,
    TransitionRoot
} from '@headlessui/vue'
import {
    PlusCircleIcon,
    PencilSquareIcon,
    TrashIcon
} from '@heroicons/vue/24/outline'

interface NodeData {
    id: string
    label: string
    difficulty: string
    importance: string
    group: number | string
    description?: string
}

const props = withDefaults(defineProps<{
    isOpen: boolean
    nodeId: string
    nodeLabel: string
    nodeData: NodeData
}>(), {
    isOpen: false,
    nodeId: '',
    nodeLabel: '',
    nodeData: () => ({
        id: '',
        label: '',
        difficulty: '易',
        importance: '否',
        group: 0,
        description: ''
    })
})

const emit = defineEmits(['close', 'add-node', 'edit-node', 'delete-node'])

// 使用本地数据以支持编辑
const localNodeData = ref<NodeData>({ ...props.nodeData })

// 监听父组件数据变化
watch(() => props.nodeData, (newVal) => {
    localNodeData.value = { ...newVal }
}, { deep: true })

const handleSave = () => {
    emit('edit-node', { ...localNodeData.value })
    closeModal()
}

const handleAddNode = () => {
    emit('add-node', props.nodeId)
    closeModal()
}

const handleDelete = () => {
    emit('delete-node', props.nodeId)
    closeModal()
}

const closeModal = () => {
    emit('close')
}
</script>