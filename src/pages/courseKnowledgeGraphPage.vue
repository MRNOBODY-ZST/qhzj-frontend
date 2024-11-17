<template>
    <TemplatePage>
        <div class="absolute inset-0 flex">
            <div ref="visNetwork" class=""></div>
        </div>
    </TemplatePage>
    <KnowledgegraphNodeDrawer
        :knowledge-graph-node-id="knowledgeGraphNodeId"
        :knowledge-graph-node-label="knowledgeGraphNodeLabel"
        :course-id="course"
        v-model:open="open"
    ></KnowledgegraphNodeDrawer>
    <KnowledgeNodeModal
        :is-open="contextMenuOpen"
        :node-id="selectedNodeData.id"
        :node-label="selectedNodeData.label"
        :node-data="selectedNodeData"
        @close="handleContextMenuClose"
        @add-node="handleAddNode"
        @edit-node="handleEditNode"
        @delete-node="handleDeleteNode"
    />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { DataSet, Network, type Node, type Edge } from 'vis-network/standalone'
import TemplatePage from '@/components/Template.vue'
import KnowledgeNodeModal from '@/components/KnowledgeNodeModal.vue'
import { useUserStore } from '@/stores/userStore'
import KnowledgegraphNodeDrawer from '@/components/KnowledgegraphNodeDrawer.vue'

const userStore = useUserStore()
const route = useRoute()
const course = ref<string>(route.params.courseId)
const open = ref(false)
const knowledgeGraphNodeId = ref('')
const knowledgeGraphNodeLabel = ref('')

// Network related refs
const visNetwork = ref<HTMLElement | null>(null)
let network: Network | null = null

// Modal controls
const contextMenuOpen = ref(false)
const selectedNodeData = ref({
    id: '',
    label: '',
    difficulty: '易',
    importance: '否',
    group: 0,
    description: ''
})

interface CustomNode extends Node {
    difficulty?: string
    importance?: string
    group?: string | number
    description?: string
}

// 节点操作处理函数
const handleAddNode = async (parentId: string) => {
    const nodes = network?.body.data.nodes as DataSet<CustomNode>
    const edges = network?.body.data.edges as DataSet<Edge>

    // 生成新的节点ID
    const newNodeId = `point_${nodes.length + 1}`

    // 添加新节点
    const newNode: CustomNode = {
        id: newNodeId,
        label: '新知识点',
        difficulty: '易',
        importance: '否',
        group: (nodes.get(parentId) as CustomNode)?.group,
        description: ''
    }

    try {
        await nodes.add(newNode)
        // 添加与父节点的连接
        await edges.add({
            from: parentId,
            to: newNodeId
        })

        // 可以在这里添加与后端的通信逻辑

    } catch (error) {
        console.error('添加节点失败:', error)
        // 添加错误处理逻辑
    }
}

const handleEditNode = async (updatedData: CustomNode) => {
    const nodes = network?.body.data.nodes as DataSet<CustomNode>

    try {
        await nodes.update({
            id: updatedData.id,
            label: updatedData.label,
            difficulty: updatedData.difficulty,
            importance: updatedData.importance,
            group: updatedData.group,
            description: updatedData.description
        })

        // 可以在这里添加与后端的通信逻辑
        contextMenuOpen.value = false

    } catch (error) {
        console.error('编辑节点失败:', error)
        // 添加错误处理逻辑
    }
}

const handleDeleteNode = async (nodeId: string) => {
    const nodes = network?.body.data.nodes as DataSet<CustomNode>
    const edges = network?.body.data.edges as DataSet<Edge>

    try {
        // 删除与该节点相关的所有边
        const connectedEdges = network?.getConnectedEdges(nodeId) || []
        await edges.remove(connectedEdges)

        // 删除节点
        await nodes.remove(nodeId)

        // 可以在这里添加与后端的通信逻辑
        contextMenuOpen.value = false

    } catch (error) {
        console.error('删除节点失败:', error)
        // 添加错误处理逻辑
    }
}

// Network initialization and event handling
onMounted(() => {
    if (!visNetwork.value) return

    let nodes = new DataSet<CustomNode>([
        {
            id: 'point_1',
            label: '背景及概述',
            difficulty: ' ',
            importance: '否',
            group: 0
        },
        {
            id: 'point_2',
            label: '天馈系统常用参数含义',
            difficulty: ' ',
            importance: '否',
            group: 0
        },
        {
            id: 'point_3',
            label: '移动通信优化技术原理与方法',
            difficulty: ' ',
            importance: '否',
            group: 0
        },
        {
            id: 'point_4',
            label: '测试信令流程Uu口信息',
            difficulty: ' ',
            importance: '否',
            group: 0
        },
        {
            id: 'point_5',
            label: '移动通信网络优化专题',
            difficulty: ' ',
            importance: '否',
            group: 0
        },
        {
            id: 'point_6',
            label: '综合项目实践',
            difficulty: ' ',
            importance: '否',
            group: 0
        },
        {
            id: 'point_7',
            label: '移动通信发展及应用趋势',

            difficulty: ' ',
            importance: '否',
            group: 1
        },
        {
            id: 'point_8',
            label: '移动通信系统概述',

            difficulty: ' ',
            importance: '否',
            group: 1
        },
        {
            id: 'point_9',
            label: '移动通信网络架构',

            difficulty: ' ',
            importance: '否',
            group: 1
        },
        {
            id: 'point_10',
            label: '5G系统关键技术',

            difficulty: ' ',
            importance: '否',
            group: 1
        },
        {
            id: 'point_11',
            label: '多天线技术',

            difficulty: ' ',
            importance: '否',
            group: 2
        },
        {
            id: 'point_12',
            label: '智能天线',

            difficulty: ' ',
            importance: '否',
            group: 2
        },
        {
            id: 'point_13',
            label: '天线挂高',

            difficulty: ' ',
            importance: '否',
            group: 2
        },
        {
            id: 'point_14',
            label: '天线方位角',

            difficulty: ' ',
            importance: '否',
            group: 2
        },
        {
            id: 'point_15',
            label: '天线下倾角',

            difficulty: ' ',
            importance: '否',
            group: 2
        },
        {
            id: 'point_16',
            label: '天线隔离度',

            difficulty: ' ',
            importance: '否',
            group: 2
        },
        {
            id: 'point_17',
            label: '优化路测概述',

            difficulty: ' ',
            importance: '否',
            group: 3
        },
        {
            id: 'point_18',
            label: '路测作业工具介绍',

            difficulty: ' ',
            importance: '否',
            group: 3
        },
        {
            id: 'point_19',
            label: '路测作业工具使用',

            difficulty: ' ',
            importance: '否',
            group: 3
        },
        {
            id: 'point_20',
            label: '物理层过程',

            difficulty: ' ',
            importance: '否',
            group: 4
        },
        {
            id: 'point_21',
            label: '系统消息',

            difficulty: ' ',
            importance: '否',
            group: 4
        },
        {
            id: 'point_22',
            label: '附着流程',

            difficulty: ' ',
            importance: '否',
            group: 4
        },
        {
            id: 'point_23',
            label: 'TAU信令流程',

            difficulty: ' ',
            importance: '否',
            group: 4
        },
        {
            id: 'point_24',
            label: '去附着流程',

            difficulty: ' ',
            importance: '否',
            group: 4
        },
        {
            id: 'point_25',
            label: '切换信令流程',

            difficulty: ' ',
            importance: '否',
            group: 4
        },
        {
            id: 'point_26',
            label: '覆盖专题',

            difficulty: ' ',
            importance: '否',
            group: 5
        },
        {
            id: 'point_27',
            label: '干扰专题',

            difficulty: ' ',
            importance: '否',
            group: 5
        },
        {
            id: 'point_28',
            label: '切换专题',

            difficulty: ' ',
            importance: '否',
            group: 5
        },
        {
            id: 'point_29',
            label: '簇优化项目实践',

            difficulty: ' ',
            importance: '否',
            group: 6
        },
        {
            id: 'point_30',
            label: '常用天线类型',

            difficulty: ' ',
            importance: '否',
            group: 2
        },
        {
            id: 'point_31',
            label: '移动通信发展历史',

            difficulty: '易',
            importance: '否',
            group: 7
        },
        {
            id: 'point_32',
            label: '第五代移动通信技术',

            difficulty: '中',
            importance: '是',
            group: 7
        },
        {
            id: 'point_33',
            label: '第六代无线技术',

            difficulty: '中',
            importance: '是',
            group: 7
        },
        {
            id: 'point_34',
            label: 'LTE系统概述',

            difficulty: '中',
            importance: '否',
            group: 8
        },
        {
            id: 'point_35',
            label: 'TD-LTE核心技术',

            difficulty: '易',
            importance: '是',
            group: 8
        },
        {
            id: 'point_36',
            label: '5G系统概述',

            difficulty: '易',
            importance: '否',
            group: 8
        },
        {
            id: 'point_37',
            label: '5G业务与应用面临的挑战',

            difficulty: '中',
            importance: '是',
            group: 8
        },
        {
            id: 'point_38',
            label: 'LTE系统架构',

            difficulty: '中',
            importance: '否',
            group: 9
        },
        {
            id: 'point_39',
            label: '5G网络架构',

            difficulty: '易',
            importance: '是',
            group: 9
        },
        {
            id: 'point_40',
            label: '双工技术',

            difficulty: '难',
            importance: '是',
            group: 10
        },
        {
            id: 'point_41',
            label: '频分多址技术',

            difficulty: '难',
            importance: '是',
            group: 10
        },
        {
            id: 'point_42',
            label: 'Massive MIMO技术',

            difficulty: '易',
            importance: '是',
            group: 10
        },
        {
            id: 'point_43',
            label: '协作传输技术等',

            difficulty: '易',
            importance: '是',
            group: 10
        },
        {
            id: 'point_44',
            label: '硬件平台认知实验',

            difficulty: '易',
            importance: '是',
            group: 1
        },
        {
            id: 'point_45',
            label: '多天线技术的概念、分类',

            difficulty: '易',
            importance: '否',
            group: 11
        },
        {
            id: 'point_46',
            label: 'MIMO技术介绍',

            difficulty: '易',
            importance: '是',
            group: 11
        },
        {
            id: 'point_47',
            label: '系统的天线配置',

            difficulty: '中',
            importance: '是',
            group: 11
        },
        {
            id: 'point_48',
            label: '上行MIMO技术',

            difficulty: '易',
            importance: '否',
            group: 11
        },
        {
            id: 'point_49',
            label: '下行MIMO技术',

            difficulty: '中',
            importance: '否',
            group: 11
        },
        {
            id: 'point_50',
            label: '智能天线概念',

            difficulty: '易',
            importance: '否',
            group: 30
        },
        {
            id: 'point_51',
            label: '智能天线特点',

            difficulty: '易',
            importance: '否',
            group: 30
        },
        {
            id: 'point_52',
            label: '智能天线优势',

            difficulty: '易',
            importance: '否',
            group: 30
        },
        {
            id: 'point_53',
            label: '天线类型',

            difficulty: '中',
            importance: '是',
            group: 12
        },
        {
            id: 'point_54',
            label: '不同天线类型间的区别',

            difficulty: '易',
            importance: '否',
            group: 12
        },
        {
            id: 'point_55',
            label: '天线挂高介绍',

            difficulty: '中',
            importance: '是',
            group: 13
        },
        {
            id: 'point_56',
            label: '天线方位角介绍',

            difficulty: '难',
            importance: '是',
            group: 14
        },
        {
            id: 'point_57',
            label: '天线下倾角介绍',

            difficulty: '易',
            importance: '是',
            group: 15
        },
        {
            id: 'point_58',
            label: '天线隔离度要求',

            difficulty: '中',
            importance: '是',
            group: 16
        },
        {
            id: 'point_59',
            label: '网络拓扑配置实验',

            difficulty: '难',
            importance: '是',
            group: 2
        },
        {
            id: 'point_60',
            label: '路测定义',

            difficulty: '中',
            importance: '是',
            group: 17
        },
        {
            id: 'point_61',
            label: '路测工作量',

            difficulty: '难',
            importance: '否',
            group: 17
        },
        {
            id: 'point_62',
            label: '路测工作流程',

            difficulty: '难',
            importance: '是',
            group: 17
        },
        {
            id: 'point_63',
            label: '路测工具的种类',

            difficulty: '中',
            importance: '否',
            group: 18
        },
        {
            id: 'point_64',
            label: '路测作业工具的使用方法',

            difficulty: '难',
            importance: '是',
            group: 19
        },
        {
            id: 'point_65',
            label: '路测系统安装操作实验',

            difficulty: '易',
            importance: '是',
            group: 3
        },
        {
            id: 'point_66',
            label: '物理层概述',

            difficulty: '易',
            importance: '否',
            group: 20
        },
        {
            id: 'point_67',
            label: '小区搜索和小区重选',

            difficulty: '中',
            importance: '是',
            group: 20
        },
        {
            id: 'point_68',
            label: '随机接入',

            difficulty: '中',
            importance: '是',
            group: 20
        },
        {
            id: 'point_69',
            label: '功率控制过程',

            difficulty: '难',
            importance: '否',
            group: 20
        },
        {
            id: 'point_70',
            label: '系统消息的分类',

            difficulty: '中',
            importance: '是',
            group: 21
        },
        {
            id: 'point_71',
            label: '各个SIB包含的具体内容',

            difficulty: '易',
            importance: '是',
            group: 21
        },
        {
            id: 'point_72',
            label: '系统消息的获取和更新 ',

            difficulty: '中',
            importance: '是',
            group: 21
        },
        {
            id: 'point_73',
            label: 'Attach流程',

            difficulty: '中',
            importance: '是',
            group: 22
        },
        {
            id: 'point_74',
            label: 'TAU触发原因',

            difficulty: '中',
            importance: '是',
            group: 23
        },
        {
            id: 'point_75',
            label: 'TAU具体流程',

            difficulty: '中',
            importance: '是',
            group: 23
        },
        {
            id: 'point_76',
            label: 'EPS承载修改和释放流程',

            difficulty: '难',
            importance: '是',
            group: 24
        },
        {
            id: 'point_77',
            label: 'Detach流程',

            difficulty: '易',
            importance: '是',
            group: 24
        },
        {
            id: 'point_78',
            label: '切换的概念、目的、类型',

            difficulty: '中',
            importance: '否',
            group: 25
        },
        {
            id: 'point_79',
            label: '切换的具体流程',

            difficulty: '难',
            importance: '是',
            group: 25
        },
        {
            id: 'point_80',
            label: '信令流程分析实验',

            difficulty: '难',
            importance: '是',
            group: 4
        },
        {
            id: 'point_81',
            label: '覆盖问题的概述',

            difficulty: '难',
            importance: '是',
            group: 26
        },
        {
            id: 'point_82',
            label: '覆盖问题的分析和优化',

            difficulty: '难',
            importance: '是',
            group: 26
        },
        {
            id: 'point_83',
            label: '智慧航运通信虚拟仿真——弱覆盖实验',

            difficulty: '难',
            importance: '是',
            group: 26
        },
        {
            id: 'point_84',
            label: '干扰问题的概述',

            difficulty: '难',
            importance: '否',
            group: 27
        },
        {
            id: 'point_85',
            label: '干扰的分析和优化方法',

            difficulty: '难',
            importance: '是',
            group: 27
        },
        {
            id: 'point_86',
            label: '智慧航运通信虚拟仿真——模三干扰实验',

            difficulty: '难',
            importance: '是',
            group: 27
        },
        {
            id: 'point_87',
            label: '切换问题的概述',

            difficulty: '难',
            importance: '否',
            group: 28
        },
        {
            id: 'point_88',
            label: '切换问题的分析和优化',

            difficulty: '难',
            importance: '是',
            group: 28
        },
        {
            id: 'point_89',
            label: '智慧航运通信虚拟仿真——切换实验',

            difficulty: '难',
            importance: '是',
            group: 28
        },
        {
            id: 'point_90',
            label: '网络簇优化概述',

            difficulty: '难',
            importance: '是',
            group: 29
        },
        {
            id: 'point_91',
            label: '智慧航运通信虚拟仿真——簇优化实验',

            difficulty: '难',
            importance: '是',
            group: 29
        },
        {
            id: 'point_92',
            label: '港口智能信息化工程项目管理实验',

            difficulty: '难',
            importance: '是',
            group: 93
        },
        {
            id: 'point_93',
            label: '综合工程项目管理实践',

            difficulty: ' ',
            importance: '否',
            group: 6
        }
    ])
    var edges = new DataSet<Edge>([
        {
            from: 'point_1',
            to: 'point_7'
        },
        {
            from: 'point_1',
            to: 'point_8'
        },
        {
            from: 'point_1',
            to: 'point_9'
        },
        {
            from: 'point_1',
            to: 'point_10'
        },
        {
            from: 'point_2',
            to: 'point_11'
        },
        {
            from: 'point_2',
            to: 'point_12'
        },
        {
            from: 'point_2',
            to: 'point_13'
        },
        {
            from: 'point_2',
            to: 'point_14'
        },
        {
            from: 'point_2',
            to: 'point_15'
        },
        {
            from: 'point_2',
            to: 'point_16'
        },
        {
            from: 'point_3',
            to: 'point_17'
        },
        {
            from: 'point_3',
            to: 'point_18'
        },
        {
            from: 'point_3',
            to: 'point_19'
        },
        {
            from: 'point_4',
            to: 'point_20'
        },
        {
            from: 'point_4',
            to: 'point_21'
        },
        {
            from: 'point_4',
            to: 'point_22'
        },
        {
            from: 'point_4',
            to: 'point_23'
        },
        {
            from: 'point_4',
            to: 'point_24'
        },
        {
            from: 'point_4',
            to: 'point_25'
        },
        {
            from: 'point_5',
            to: 'point_26'
        },
        {
            from: 'point_5',
            to: 'point_27'
        },
        {
            from: 'point_5',
            to: 'point_28'
        },
        {
            from: 'point_6',
            to: 'point_29'
        },
        {
            from: 'point_2',
            to: 'point_30'
        },
        {
            from: 'point_7',
            to: 'point_31'
        },
        {
            from: 'point_7',
            to: 'point_32'
        },
        {
            from: 'point_7',
            to: 'point_33'
        },
        {
            from: 'point_8',
            to: 'point_34'
        },
        {
            from: 'point_8',
            to: 'point_35'
        },
        {
            from: 'point_8',
            to: 'point_36'
        },
        {
            from: 'point_8',
            to: 'point_37'
        },
        {
            from: 'point_9',
            to: 'point_38'
        },
        {
            from: 'point_9',
            to: 'point_39'
        },
        {
            from: 'point_10',
            to: 'point_40'
        },
        {
            from: 'point_10',
            to: 'point_41'
        },
        {
            from: 'point_10',
            to: 'point_42'
        },
        {
            from: 'point_10',
            to: 'point_43'
        },
        {
            from: 'point_1',
            to: 'point_44'
        },
        {
            from: 'point_11',
            to: 'point_45'
        },
        {
            from: 'point_11',
            to: 'point_46'
        },
        {
            from: 'point_11',
            to: 'point_47'
        },
        {
            from: 'point_11',
            to: 'point_48'
        },
        {
            from: 'point_11',
            to: 'point_49'
        },
        {
            from: 'point_30',
            to: 'point_50'
        },
        {
            from: 'point_30',
            to: 'point_51'
        },
        {
            from: 'point_30',
            to: 'point_52'
        },
        {
            from: 'point_12',
            to: 'point_53'
        },
        {
            from: 'point_12',
            to: 'point_54'
        },
        {
            from: 'point_13',
            to: 'point_55'
        },
        {
            from: 'point_14',
            to: 'point_56'
        },
        {
            from: 'point_15',
            to: 'point_57'
        },
        {
            from: 'point_16',
            to: 'point_58'
        },
        {
            from: 'point_2',
            to: 'point_59'
        },
        {
            from: 'point_17',
            to: 'point_60'
        },
        {
            from: 'point_17',
            to: 'point_61'
        },
        {
            from: 'point_17',
            to: 'point_62'
        },
        {
            from: 'point_18',
            to: 'point_63'
        },
        {
            from: 'point_19',
            to: 'point_64'
        },
        {
            from: 'point_3',
            to: 'point_65'
        },
        {
            from: 'point_20',
            to: 'point_66'
        },
        {
            from: 'point_20',
            to: 'point_67'
        },
        {
            from: 'point_20',
            to: 'point_68'
        },
        {
            from: 'point_20',
            to: 'point_69'
        },
        {
            from: 'point_21',
            to: 'point_70'
        },
        {
            from: 'point_21',
            to: 'point_71'
        },
        {
            from: 'point_21',
            to: 'point_72'
        },
        {
            from: 'point_22',
            to: 'point_73'
        },
        {
            from: 'point_23',
            to: 'point_74'
        },
        {
            from: 'point_23',
            to: 'point_75'
        },
        {
            from: 'point_24',
            to: 'point_76'
        },
        {
            from: 'point_24',
            to: 'point_77'
        },
        {
            from: 'point_25',
            to: 'point_78'
        },
        {
            from: 'point_25',
            to: 'point_79'
        },
        {
            from: 'point_4',
            to: 'point_80'
        },
        {
            from: 'point_26',
            to: 'point_81'
        },
        {
            from: 'point_26',
            to: 'point_82'
        },
        {
            from: 'point_26',
            to: 'point_83'
        },
        {
            from: 'point_27',
            to: 'point_84'
        },
        {
            from: 'point_27',
            to: 'point_85'
        },
        {
            from: 'point_27',
            to: 'point_86'
        },
        {
            from: 'point_28',
            to: 'point_87'
        },
        {
            from: 'point_28',
            to: 'point_88'
        },
        {
            from: 'point_28',
            to: 'point_89'
        },
        {
            from: 'point_29',
            to: 'point_90'
        },
        {
            from: 'point_29',
            to: 'point_91'
        },
        {
            from: 'point_93',
            to: 'point_92'
        },
        {
            from: 'point_6',
            to: 'point_93'
        }
    ])

    const data = {
        nodes: nodes,
        edges: edges
    }

    const options = {
        nodes: {
            shape: 'dot',
            size: 16
        },
        physics: {
            forceAtlas2Based: {
                gravitationalConstant: -26,
                centralGravity: 0.005,
                springLength: 230,
                springConstant: 0.18
            },
            maxVelocity: 200,
            solver: 'forceAtlas2Based',
            timestep: 0.35,
            stabilization: {
                iterations: 600
            }
        },
        autoResize: true,
        height: '100%',
        width: '100%',
        manipulation: {
            enabled: false
        }
    }

    network = new Network(visNetwork.value, data, options)

    // 添加右键菜单事件
    network.on('oncontext', function (properties) {
        const nodeId = properties.nodes[0]
        if (nodeId !== undefined) {
            // 阻止默认的右键菜单
            properties.event.preventDefault()

            const clickedNode = nodes.get(nodeId) as CustomNode
            if (clickedNode) {
                selectedNodeData.value = {
                    id: nodeId,
                    label: clickedNode.label as string,
                    difficulty: clickedNode.difficulty || '易',
                    importance: clickedNode.importance || '否',
                    group: clickedNode.group || 0,
                    description: clickedNode.description || ''
                }
                contextMenuOpen.value = true
            }
        }
    })

    // 普通点击事件 - 关闭右键菜单
    network.on('click', function (properties) {
        console.log(properties)
        const nodeId = properties.nodes[0] // 获取点击的节点ID
        if (nodeId !== undefined) {
            // 通过nodeId获取节点数据
            const clickedNode = nodes.get(nodeId)
            if (clickedNode) {
                knowledgeGraphNodeId.value = clickedNode.id
                knowledgeGraphNodeLabel.value = clickedNode.label
                console.log('Clicked node label:', clickedNode.label)
                open.value = true
            }
        }
    })

    // 添加缩放事件监听
    network.on('zoom', function () {
        // 可以在这里添加缩放相关的逻辑
    })

    // 添加拖拽事件监听
    network.on('dragEnd', function (properties) {
        if (properties.nodes.length > 0) {
            // 可以在这里添加节点拖拽后的位置保存逻辑
            const nodePositions = {}
            properties.nodes.forEach((nodeId) => {
                const position = network?.getPosition(nodeId)
                nodePositions[nodeId] = position
            })
            // 可以发送到后端保存位置信息
        }
    })

    // 监听窗口大小变化
    window.addEventListener('resize', resizeNetwork)

    // 初始化完成后，适应视图
    network.fit()
})

// Cleanup
onUnmounted(() => {
    window.removeEventListener('resize', resizeNetwork)
    if (network) {
        network.destroy()
        network = null
    }
})

// Utility functions
const resizeNetwork = () => {
    if (network) {
        network.fit()
    }
}

// 关闭右键菜单
const handleContextMenuClose = () => {
    contextMenuOpen.value = false
}
</script>
