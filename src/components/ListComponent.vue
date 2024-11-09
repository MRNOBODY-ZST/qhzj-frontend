<template>
    <div class="mt-32">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="sm:flex sm:items-center">
                <div class="sm:flex-auto">
                    <h1
                        class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
                    >
                        教学日历
                    </h1>
                    <p class="mt-4 font-medium text-gray-500 text-xl/8">
                        2024-2025学年第1学期
                    </p>
                </div>
            </div>
        </div>
        <div class="mt-8 flow-root overflow-hidden">
            <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <table class="w-full text-left">
                    <thead class="bg-white">
                        <tr>
                            <th
                                v-for="column in tableIndex"
                                :key="column"
                                scope="col"
                                :class="getColumnHeaderClass(column)"
                            >
                                {{ formatColumnName(column) }}
                                <div
                                    v-if="column === tableIndex[0]"
                                    class="absolute inset-y-0 right-full -z-10 w-screen border-b border-b-gray-200"
                                />
                                <div
                                    v-if="column === tableIndex[0]"
                                    class="absolute inset-y-0 left-0 -z-10 w-screen border-b border-b-gray-200"
                                />
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="content in contents" :key="content[0]">
                            <td
                                v-for="column in tableIndex"
                                :key="column"
                                :class="getColumnClass(column)"
                            >
                                {{ content[column as keyof typeof content] }}
                                <div
                                    v-if="column === tableIndex[0]"
                                    class="absolute bottom-0 right-full h-px w-screen bg-gray-100"
                                />
                                <div
                                    v-if="column === tableIndex[0]"
                                    class="absolute bottom-0 left-0 h-px w-screen bg-gray-100"
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface Props {
    tableIndex: string[]
    contents: string[]
}

const props = defineProps<Props>()

const formatColumnName = (column: string): string => {
    return column.charAt(0).toUpperCase() + column.slice(1)
}

type ResponsiveClasses = {
    [key: string]: string
}

const responsiveClasses: ResponsiveClasses = {
    title: 'hidden sm:table-cell',
    email: 'hidden md:table-cell'
} as const

const getColumnHeaderClass = (column: string): string => {
    const baseClass = 'py-3.5 text-left text-sm font-semibold text-gray-900'

    if (column === props.tableIndex[0]) {
        return `relative isolate pr-3 ${baseClass}`
    }

    const responsiveClass =
        column in responsiveClasses ? responsiveClasses[column] : ''

    return `${responsiveClass} px-3 ${baseClass}`.trim()
}

const getColumnClass = (column: string): string => {
    if (column === props.tableIndex[0]) {
        return 'relative py-4 pr-3 text-sm font-medium text-gray-900'
    }

    const responsiveClass =
        column in responsiveClasses ? responsiveClasses[column] : ''

    return `${responsiveClass} px-3 py-4 text-sm text-gray-500`.trim()
}
</script>
