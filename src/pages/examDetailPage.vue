<template>
    <div class="max-w-6xl mx-auto p-5 bg-gray-50 rounded-lg shadow-md">
        <!-- 考试头部信息 -->
        <div class="mb-8 pb-4 border-b border-gray-200">
            <h1 class="text-center text-xl font-bold text-gray-800 mb-2">{{ examTitle }}</h1>
            <div class="flex justify-center gap-5 text-gray-600 text-sm">
                <span><strong>题量</strong>: {{ questionCount }}题</span>
                <span><strong>满分</strong>: {{ totalScore }}分</span>
                <span><strong>作答时间</strong>: {{ examTime }}</span>
            </div>
        </div>

        <!-- 考试主体内容 -->
        <div class="flex flex-col lg:flex-row gap-6">
            <!-- 左栏答题区域 -->
            <div class="w-full lg:w-3/4">
                <!-- 单选题部分 -->
                <section v-if="singleChoiceQuestions.length > 0" id="section-single" class="mb-8 -mt-4">
                    <h2 class="text-lg font-bold text-gray-800 border-l-4 border-blue-500 pl-3 my-5">
                        一、单选题（共{{ singleChoiceQuestions.length }}题，{{ singleChoiceScore }}分）
                    </h2>
                    <div v-for="(question, index) in singleChoiceQuestions" :key="'single-' + index"
                        :id="'q-single-' + index" class="bg-white p-4 mb-4 rounded shadow-sm">
                        <div class="question-content">
                            <p class="mb-4 flex items-start">
                                <span class="mr-1">{{ index + 1 }}.</span>
                                <span class="text-gray-400 mr-2">(单选题)</span>
                                <span class="flex-1" v-html="renderMarkdown(question.content)"></span>
                            </p>
                            <div class="space-y-2">
                                <div v-for="(option, optIndex) in question.options" :key="'single-opt-' + optIndex"
                                    class="flex items-center">
                                    <input type="radio" :id="'single-' + index + '-' + optIndex" :name="'single-' + index"
                                        :value="option.value" v-model="question.userAnswer" class="mr-2">
                                    <label :for="'single-' + index + '-' + optIndex">
                                        {{ option.label }}. {{ option.text }}
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div v-if="showAnswers" class="mt-4 pt-4 border-t border-dashed border-gray-200 text-sm">
                            <p class="mb-1">
                                <strong>我的答案：<span :class="{
                                    'text-red-500': !question.userAnswer || question.userAnswer !== question.correctAnswer,
                                    'text-green-500': question.userAnswer === question.correctAnswer
                                }">
                                        {{ question.userAnswer || '未作答' }}
                                    </span></strong>

                                <span v-if="question.userAnswer === question.correctAnswer"
                                    class="text-green-500 ml-2 text-4xl">✓</span>
                                <span v-else-if="question.userAnswer" class="text-red-500 ml-2 text-4xl">✗</span>
                            </p>
                            <p class="text-green-600 font-semibold">正确答案：{{ question.correctAnswer }}</p>
                        </div>
                    </div>
                </section>

                <!-- 多选题部分 -->
                <section v-if="multiChoiceQuestions.length > 0" id="section-multi" class="mb-8">
                    <h2 class="text-lg font-bold text-gray-800 border-l-4 border-blue-500 pl-3 my-5">
                        二、多选题（共{{ multiChoiceQuestions.length }}题，{{ multiChoiceScore }}分）
                    </h2>
                    <div v-for="(question, index) in multiChoiceQuestions" :key="'multi-' + index" :id="'q-multi-' + index"
                        class="bg-white p-4 mb-4 rounded shadow-sm">
                        <div class="question-content">
                            <p class="mb-4 flex items-start">
                                <span class="mr-1">{{ singleChoiceQuestions.length + index + 1 }}.</span>
                                <span class="text-gray-400 mr-2">(多选题)</span>
                                <span class="flex-1" v-html="renderMarkdown(question.content)"></span>
                            </p>
                            <div class="space-y-2">
                                <div v-for="(option, optIndex) in question.options" :key="'multi-opt-' + optIndex"
                                    class="flex items-center">
                                    <input type="checkbox" :id="'multi-' + index + '-' + optIndex" :name="'multi-' + index"
                                        :value="option.value" v-model="question.userAnswer" class="mr-2">
                                    <label :for="'multi-' + index + '-' + optIndex">
                                        {{ option.label }}. {{ option.text }}
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div v-if="showAnswers" class="mt-4 pt-4 border-t border-dashed border-gray-200 text-sm">
                            <p class="mb-1">
                                <strong>我的答案：<span :class="{
                                    'text-red-500': question.userAnswer.length === 0 || !isAnswerCorrect(question),
                                    'text-green-500': isAnswerCorrect(question)
                                }">
                                        {{ question.userAnswer.join(', ') || '未作答' }}
                                    </span></strong>

                                <span v-if="isAnswerCorrect(question)" class="text-green-500 ml-2 text-4xl">✓</span>
                                <span v-else-if="question.userAnswer.length" class="text-red-500 ml-2 text-4xl">✗</span>
                            </p>
                            <p class="text-green-600 font-semibold">正确答案：{{ question.correctAnswer.join(', ') }}</p>
                        </div>
                    </div>
                </section>

                <!-- 判断题部分 -->
                <section v-if="judgementQuestions.length > 0" id="section-judge" class="mb-8">
                    <h2 class="text-lg font-bold text-gray-800 border-l-4 border-blue-500 pl-3 my-5">
                        三、判断题（共{{ judgementQuestions.length }}题，{{ judgementScore }}分）
                    </h2>
                    <div v-for="(question, index) in judgementQuestions" :key="'judge-' + index" :id="'q-judge-' + index"
                        class="bg-white p-4 mb-4 rounded shadow-sm">
                        <div class="question-content">
                            <p class="mb-4 flex items-start">
                                <span class="mr-1">{{ singleChoiceQuestions.length + multiChoiceQuestions.length + index + 1
                                }}.</span>
                                <span class="text-gray-400 mr-2">(判断题)</span>
                                <span class="flex-1" v-html="renderMarkdown(question.content)"></span>
                            </p>
                            <div class="flex gap-4">
                                <div class="flex items-center">
                                    <input type="radio" :id="'judge-' + index + '-true'" :name="'judge-' + index" value="正确"
                                        v-model="question.userAnswer" class="mr-2">
                                    <label :for="'judge-' + index + '-true'">正确</label>
                                </div>
                                <div class="flex items-center">
                                    <input type="radio" :id="'judge-' + index + '-false'" :name="'judge-' + index"
                                        value="错误" v-model="question.userAnswer" class="mr-2">
                                    <label :for="'judge-' + index + '-false'">错误</label>
                                </div>
                            </div>
                        </div>

                        <div v-if="showAnswers" class="mt-4 pt-4 border-t border-dashed border-gray-200 text-sm">
                            <p class="mb-1">
                                <strong>我的答案：<span :class="{
                                    'text-red-500': !question.userAnswer || question.userAnswer !== question.correctAnswer,
                                    'text-green-500': question.userAnswer === question.correctAnswer
                                }">
                                        {{ question.userAnswer || '未作答' }}
                                    </span></strong>

                                <span v-if="question.userAnswer === question.correctAnswer"
                                    class="text-green-500 ml-2 text-4xl">✓</span>
                                <span v-else-if="question.userAnswer" class="text-red-500 ml-2 text-4xl">✗</span>
                            </p>
                            <p class="text-green-600 font-semibold">正确答案：{{ question.correctAnswer }}</p>
                        </div>
                    </div>
                </section>

                <!-- 简答题部分 -->
                <section v-if="shortAnswerQuestions.length > 0" id="section-short" class="mb-8">
                    <h2 class="text-lg font-bold text-gray-800 border-l-4 border-blue-500 pl-3 my-5">
                        四、简答题（共{{ shortAnswerQuestions.length }}题，{{ shortAnswerScore }}分）
                    </h2>
                    <div v-for="(question, index) in shortAnswerQuestions" :key="'short-' + index" :id="'q-short-' + index"
                        class="bg-white p-4 mb-4 rounded shadow-sm">
                        <div class="question-content">
                            <p class="mb-4 flex items-start">
                                <span class="mr-1">{{ singleChoiceQuestions.length + multiChoiceQuestions.length +
                                    judgementQuestions.length + index + 1 }}.</span>
                                <span class="text-gray-400 mr-2">(简答题)</span>
                                <span class="flex-1" v-html="renderMarkdown(question.content)"></span>
                            </p>
                            <Vditor v-model="question.userAnswer" placeholder="请输入你的答案" />
                        </div>

                        <div v-if="showAnswers" class="mt-4 pt-4 border-t border-dashed border-gray-200 text-sm">
                            <p class="mb-1">
                                <strong>我的答案：<span :class="{
                                    'text-red-500': !question.userAnswer,
                                    'text-blue-500': question.userAnswer
                                }">
                                        {{ question.userAnswer || '未作答' }}
                                    </span></strong>
                            </p>
                            <p class="text-green-600 font-semibold">参考答案：{{ question.correctAnswer }}</p>
                        </div>
                    </div>
                </section>
            </div>

            <!-- 右栏作答情况 -->
            <div class="w-full lg:w-1/4 lg:sticky lg:top-5 h-fit">
                <div class="bg-white p-4 rounded shadow-sm">
                    <div class="space-y-4 mb-6">
                        <!-- 单选题导航 -->
                        <div v-if="singleChoiceQuestions.length > 0">
                            <h4 class="text-sm font-medium text-gray-600 mb-2">
                                一、单选题（{{ singleChoiceScore }}分）
                            </h4>
                            <div class="flex flex-wrap gap-2">
                                <span v-for="(question, index) in singleChoiceQuestions" :key="'single-nav-' + index"
                                    @click="scrollToQuestion('q-single-' + index)" :class="{
                                        'bg-blue-500 text-white': question.userAnswer && (!showAnswers || isAnswerCorrect(question)),
                                        'bg-red-500 text-white': showAnswers && question.userAnswer && !isAnswerCorrect(question),
                                        'bg-gray-100': !question.userAnswer
                                    }"
                                    class="w-7 h-7 flex items-center justify-center rounded cursor-pointer transition hover:bg-blue-200">
                                    {{ index + 1 }}
                                </span>
                            </div>
                        </div>

                        <!-- 多选题导航 -->
                        <div v-if="multiChoiceQuestions.length > 0">
                            <h4 class="text-sm font-medium text-gray-600 mb-2">
                                二、多选题（{{ multiChoiceScore }}分）
                            </h4>
                            <div class="flex flex-wrap gap-2">
                                <span v-for="(question, index) in multiChoiceQuestions" :key="'multi-nav-' + index"
                                    @click="scrollToQuestion('q-multi-' + index)" :class="{
                                        'bg-blue-500 text-white': question.userAnswer.length && (!showAnswers || isAnswerCorrect(question)),
                                        'bg-red-500 text-white': showAnswers && question.userAnswer.length && !isAnswerCorrect(question),
                                        'bg-gray-100': !question.userAnswer.length
                                    }"
                                    class="w-7 h-7 flex items-center justify-center rounded cursor-pointer transition hover:bg-blue-200">
                                    {{ singleChoiceQuestions.length + index + 1 }}
                                </span>
                            </div>
                        </div>

                        <!-- 判断题导航 -->
                        <div v-if="judgementQuestions.length > 0">
                            <h4 class="text-sm font-medium text-gray-600 mb-2">
                                三、判断题（{{ judgementScore }}分）
                            </h4>
                            <div class="flex flex-wrap gap-2">
                                <span v-for="(question, index) in judgementQuestions" :key="'judge-nav-' + index"
                                    @click="scrollToQuestion('q-judge-' + index)" :class="{
                                        'bg-blue-500 text-white': question.userAnswer && (!showAnswers || isAnswerCorrect(question)),
                                        'bg-red-500 text-white': showAnswers && question.userAnswer && !isAnswerCorrect(question),
                                        'bg-gray-100': !question.userAnswer
                                    }"
                                    class="w-7 h-7 flex items-center justify-center rounded cursor-pointer transition hover:bg-blue-200">
                                    {{ singleChoiceQuestions.length + multiChoiceQuestions.length + index + 1 }}
                                </span>
                            </div>
                        </div>

                        <!-- 简答题导航 -->
                        <div v-if="shortAnswerQuestions.length > 0">
                            <h4 class="text-sm font-medium text-gray-600 mb-2">
                                四、简答题（{{ shortAnswerScore }}分）
                            </h4>
                            <div class="flex flex-wrap gap-2">
                                <span v-for="(question, index) in shortAnswerQuestions" :key="'short-nav-' + index"
                                    @click="scrollToQuestion('q-short-' + index)" :class="{
                                        'bg-blue-500 text-white': question.userAnswer,
                                        'bg-gray-100': !question.userAnswer
                                    }"
                                    class="w-7 h-7 flex items-center justify-center rounded cursor-pointer transition hover:bg-blue-200">
                                    {{ singleChoiceQuestions.length + multiChoiceQuestions.length +
                                        judgementQuestions.length + index + 1 }}
                                </span>
                            </div>
                        </div>
                    </div>

                    <button @click="submitExam"
                        class="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                        提交试卷
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
  
<script setup lang="ts">
import { ref, computed } from 'vue'
import { marked } from 'marked'
import Vditor from '../components/vditorComponent.vue'

// 考试头部信息
const examTitle = ref('第3章章节检测')
const questionCount = ref(16)
const totalScore = ref(100)
const examTime = ref('2022-12-14 00:00 至 2022-12-14 23:59')
const showAnswers = ref(false)

// 题目数据
interface Option {
    label: string
    value: string
    text: string
}

interface BaseQuestion {
    content: string
    correctAnswer: string | string[]
}

interface SingleChoiceQuestion extends BaseQuestion {
    options: Option[]
    userAnswer: string
    correctAnswer: string
}

interface MultiChoiceQuestion extends BaseQuestion {
    options: Option[]
    userAnswer: string[]
    correctAnswer: string[]
}

interface JudgementQuestion extends BaseQuestion {
    userAnswer: string
    correctAnswer: string
}

interface ShortAnswerQuestion extends BaseQuestion {
    userAnswer: string
    correctAnswer: string
}

//模拟数据
const singleChoiceQuestions = ref<SingleChoiceQuestion[]>([
    {
        content: '2ASK、2PSK、2DPSK及2FSK四种信号中，带宽不等于基带信号带宽两倍的是（ ）信号。',
        options: [
            { label: 'A', value: 'A', text: '2ASK' },
            { label: 'B', value: 'B', text: '2FSK' },
            { label: 'C', value: 'C', text: '2PSK' },
            { label: 'D', value: 'D', text: '2DPSK' }
        ],
        userAnswer: '',
        correctAnswer: 'B'
    }
])

const multiChoiceQuestions = ref<MultiChoiceQuestion[]>([
    {
        content: '以下哪些是常见的前端开发框架？',
        options: [
            { label: 'A', value: 'A', text: 'Vue.js' },
            { label: 'B', value: 'B', text: 'React' },
            { label: 'C', value: 'C', text: 'Angular' },
            { label: 'D', value: 'D', text: 'Django' }
        ],
        userAnswer: [],
        correctAnswer: ['A', 'B', 'C']
    }
])

const judgementQuestions = ref<JudgementQuestion[]>([
    {
        content: 'Vue.js 是一个用于构建用户界面的框架。',
        userAnswer: '',
        correctAnswer: '正确'
    }
])

const shortAnswerQuestions = ref<ShortAnswerQuestion[]>([
    {
        content: '请简要描述知识图谱的基本概念及应用场景。',
        userAnswer: '',
        correctAnswer: '知识图谱是一种通过图形化方式表示知识的结构化表示方法，主要用于组织和展示实体之间的关系，广泛应用于搜索引擎、推荐系统等领域。'
    }
])

// 计算各部分分数
const singleChoiceScore = computed(() => (10).toFixed(1))
const multiChoiceScore = computed(() => (20).toFixed(1))
const judgementScore = computed(() => (30).toFixed(1))
const shortAnswerScore = computed(() => (40).toFixed(1))

// 判断答案是否正确
const isAnswerCorrect = (question: SingleChoiceQuestion | MultiChoiceQuestion | JudgementQuestion | ShortAnswerQuestion) => {
    if (Array.isArray(question.correctAnswer)) {
        // 多选题比较
        const multiQuestion = question as MultiChoiceQuestion
        return JSON.stringify([...multiQuestion.userAnswer].sort()) === JSON.stringify([...multiQuestion.correctAnswer].sort())
    } else {
        // 单选题或判断题比较
        const singleQuestion = question as SingleChoiceQuestion | JudgementQuestion | ShortAnswerQuestion
        return singleQuestion.userAnswer === singleQuestion.correctAnswer
    }
}

// 渲染Markdown内容
const renderMarkdown = (content: string) => {
    return marked(content)
}

// 提交试卷
const submitExam = () => {
    showAnswers.value = true
    alert('试卷已提交！')
}

// 滚动到指定题目
const scrollToQuestion = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}
</script>