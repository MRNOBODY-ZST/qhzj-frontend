<template>
    <div>
        <TransitionRoot as="template" :show="sidebarOpen">
            <Dialog
                class="relative z-50 lg:hidden"
                @close="sidebarOpen = false"
            >
                <TransitionChild
                    as="template"
                    enter="transition-opacity ease-linear duration-300"
                    enter-from="opacity-0"
                    enter-to="opacity-100"
                    leave="transition-opacity ease-linear duration-300"
                    leave-from="opacity-100"
                    leave-to="opacity-0"
                >
                    <div class="fixed inset-0 bg-gray-900/80" />
                </TransitionChild>

                <div class="fixed inset-0 flex">
                    <TransitionChild
                        as="template"
                        enter="transition ease-in-out duration-300 transform"
                        enter-from="-translate-x-full"
                        enter-to="translate-x-0"
                        leave="transition ease-in-out duration-300 transform"
                        leave-from="translate-x-0"
                        leave-to="-translate-x-full"
                    >
                        <DialogPanel
                            class="relative mr-16 flex w-full max-w-xs flex-1"
                        >
                            <TransitionChild
                                as="template"
                                enter="ease-in-out duration-300"
                                enter-from="opacity-0"
                                enter-to="opacity-100"
                                leave="ease-in-out duration-300"
                                leave-from="opacity-100"
                                leave-to="opacity-0"
                            >
                                <div
                                    class="absolute left-full top-0 flex w-16 justify-center pt-5"
                                >
                                    <button
                                        type="button"
                                        class="-m-2.5 p-2.5"
                                        @click="sidebarOpen = false"
                                    >
                                        <span class="sr-only"
                                            >Close sidebar</span
                                        >
                                        <XMarkIcon
                                            class="h-6 w-6 text-white"
                                            aria-hidden="true"
                                        />
                                    </button>
                                </div>
                            </TransitionChild>
                            <!-- Sidebar component, swap this element with another sidebar if you like -->
                            <div
                                class="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4"
                            >
                                <div class="flex h-16 shrink-0 items-center">
                                    <img
                                        class="h-8 w-auto"
                                        :src="smuLogo"
                                        alt="Your Company"
                                    />
                                </div>
                                <nav class="flex flex-1 flex-col">
                                    <ul
                                        role="list"
                                        class="flex flex-1 flex-col gap-y-7"
                                    >
                                        <li>
                                            <ul
                                                role="list"
                                                class="-mx-2 space-y-1"
                                            >
                                                <li
                                                    v-for="item in navigation"
                                                    :key="item.name"
                                                >
                                                    <a
                                                        :href="item.href"
                                                        :class="[
                                                            item.current
                                                                ? 'bg-gray-50 text-blue-600'
                                                                : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600',
                                                            'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                                        ]"
                                                    >
                                                        <component
                                                            :is="item.icon"
                                                            :class="[
                                                                item.current
                                                                    ? 'text-blue-600'
                                                                    : 'text-gray-400 group-hover:text-blue-600',
                                                                'h-6 w-6 shrink-0'
                                                            ]"
                                                            aria-hidden="true"
                                                        />
                                                        {{ item.name }}
                                                    </a>
                                                </li>
                                            </ul>
                                        </li>
                                        <li>
                                            <div
                                                class="text-xs font-semibold leading-6 text-gray-400"
                                            >
                                                <a
                                                    href="/groupDiscussion/1"
                                                    :class="[
                                                        'hover:hover:text-blue-600'
                                                    ]"
                                                    >我的小组 ></a
                                                >
                                            </div>
                                            <ul
                                                role="list"
                                                class="-mx-2 mt-2 space-y-1"
                                            >
                                                <li
                                                    v-for="team in teams"
                                                    :key="team.name"
                                                >
                                                    <a
                                                        :href="team.href"
                                                        :class="[
                                                            team.current
                                                                ? 'bg-gray-50 text-blue-600'
                                                                : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600',
                                                            'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                                        ]"
                                                    >
                                                        <span
                                                            :class="[
                                                                team.current
                                                                    ? 'border-blue-600 text-blue-600'
                                                                    : 'border-gray-200 text-gray-400 group-hover:border-blue-600 group-hover:text-blue-600',
                                                                'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium'
                                                            ]"
                                                            >{{
                                                                team.initial
                                                            }}</span
                                                        >
                                                        <span
                                                            class="truncate"
                                                            >{{
                                                                team.name
                                                            }}</span
                                                        >
                                                    </a>
                                                </li>
                                            </ul>
                                        </li>
                                        <li class="mt-auto">
                                            <a
                                                href="#"
                                                class="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                            >
                                                <Cog6ToothIcon
                                                    class="h-6 w-6 shrink-0 text-gray-400 group-hover:text-blue-600"
                                                    aria-hidden="true"
                                                />
                                                设置
                                            </a>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </Dialog>
        </TransitionRoot>

        <!-- Static sidebar for desktop -->
        <div
            class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col"
        >
            <!-- Sidebar component, swap this element with another sidebar if you like -->
            <div
                class="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4"
            >
                <div class="flex h-16 shrink-0 items-center">
                    <img class="h-8 w-auto" :src="smuLogo" alt="上海海事大学" />
                </div>
                <nav class="flex flex-1 flex-col">
                    <ul role="list" class="flex flex-1 flex-col gap-y-7">
                        <li>
                            <ul role="list" class="-mx-2 space-y-1">
                                <li v-for="item in navigation" :key="item.name">
                                    <a
                                        :href="item.href"
                                        :class="[
                                            item.current
                                                ? 'bg-gray-50 text-blue-600'
                                                : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600',
                                            'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                        ]"
                                    >
                                        <component
                                            :is="item.icon"
                                            :class="[
                                                item.current
                                                    ? 'text-blue-600'
                                                    : 'text-gray-400 group-hover:text-blue-600',
                                                'h-6 w-6 shrink-0'
                                            ]"
                                            aria-hidden="true"
                                        />
                                        {{ item.name }}
                                    </a>
                                </li>
                            </ul>
                        </li>
                        <li>
                            <div
                                class="text-xs font-semibold leading-6 text-gray-400"
                            >
                                <a
                                    href="/groupDiscussion/1"
                                    :class="['hover:hover:text-blue-600']"
                                    >我的小组 ></a
                                >
                            </div>
                            <ul role="list" class="-mx-2 mt-2 space-y-1">
                                <li v-for="team in teams" :key="team.name">
                                    <a
                                        :href="team.href"
                                        :class="[
                                            team.current
                                                ? 'bg-gray-50 text-blue-600'
                                                : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600',
                                            'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                        ]"
                                    >
                                        <span
                                            :class="[
                                                team.current
                                                    ? 'border-blue-600 text-blue-600'
                                                    : 'border-gray-200 text-gray-400 group-hover:border-blue-600 group-hover:text-blue-600',
                                                'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium'
                                            ]"
                                            >{{ team.initial }}</span
                                        >
                                        <span class="truncate">{{
                                            team.name
                                        }}</span>
                                    </a>
                                </li>
                            </ul>
                        </li>
                        <li class="mt-auto">
                            <a
                                href="#"
                                class="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                            >
                                <Cog6ToothIcon
                                    class="h-6 w-6 shrink-0 text-gray-400 group-hover:text-blue-600"
                                    aria-hidden="true"
                                />
                                设置
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>

        <div class="lg:pl-72">
            <div
                class="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8"
            >
                <button
                    type="button"
                    class="-m-2.5 p-2.5 text-gray-700 lg:hidden"
                    @click="sidebarOpen = true"
                >
                    <span class="sr-only">打开侧边栏</span>
                    <Bars3Icon class="h-6 w-6" aria-hidden="true" />
                </button>

                <!-- Separator -->
                <div
                    class="h-6 w-px bg-gray-200 lg:hidden"
                    aria-hidden="true"
                />

                <div class="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                    <form class="relative flex flex-1" action="#" method="GET">
                        <label for="search-field" class="sr-only">搜索</label>
                        <MagnifyingGlassIcon
                            class="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400"
                            aria-hidden="true"
                        />
                        <input
                            id="search-field"
                            class="block h-full w-full border-0 py-0 pl-8 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm"
                            placeholder="搜索 . . ."
                            type="search"
                            name="search"
                        />
                    </form>
                    <div class="flex items-center gap-x-4 lg:gap-x-6">
                        <button
                            type="button"
                            class="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500"
                        >
                            <span class="sr-only">查看通知</span>
                            <BellIcon class="h-6 w-6" aria-hidden="true" />
                        </button>

                        <!-- Separator -->
                        <div
                            class="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200"
                            aria-hidden="true"
                        />

                        <!-- Profile dropdown -->
                        <Menu as="div" class="relative">
                            <MenuButton class="-m-1.5 flex items-center p-1.5">
                                <span class="sr-only">个人资料</span>
                                <img
                                    class="h-8 w-8 rounded-full bg-gray-50"
                                    :src="avata"
                                    alt=""
                                />
                                <span class="hidden lg:flex lg:items-center">
                                    <span
                                        class="ml-4 text-sm font-semibold leading-6 text-gray-900"
                                        aria-hidden="true"
                                        >{{ username }}</span
                                    >
                                    <ChevronDownIcon
                                        class="ml-2 h-5 w-5 text-gray-400"
                                        aria-hidden="true"
                                    />
                                </span>
                            </MenuButton>
                            <transition
                                enter-active-class="transition ease-out duration-100"
                                enter-from-class="transform opacity-0 scale-95"
                                enter-to-class="transform opacity-100 scale-100"
                                leave-active-class="transition ease-in duration-75"
                                leave-from-class="transform opacity-100 scale-100"
                                leave-to-class="transform opacity-0 scale-95"
                            >
                                <MenuItems
                                    class="absolute right-0 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none"
                                >
                                    <MenuItem
                                        v-for="item in userNavigation"
                                        :key="item.name"
                                        v-slot="{ active }"
                                    >
                                        <a
                                            :href="item.href"
                                            :class="[
                                                active ? 'bg-gray-50' : '',
                                                'block px-3 py-1 text-sm leading-6 text-gray-900'
                                            ]"
                                            >{{ item.name }}</a
                                        >
                                    </MenuItem>
                                </MenuItems>
                            </transition>
                        </Menu>
                    </div>
                </div>
            </div>

            <main class="py-10">
                <div class="px-4 sm:px-6 lg:px-8">
                    <slot></slot>
                </div>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import {
    Dialog,
    DialogPanel,
    Menu,
    MenuButton,
    MenuItem,
    MenuItems,
    TransitionChild,
    TransitionRoot
} from '@headlessui/vue'
import {
    BookOpenIcon,
    Bars3Icon,
    BellIcon,
    CalendarIcon,
    Cog6ToothIcon,
    UserCircleIcon,
    PencilSquareIcon,
    HomeIcon,
    XMarkIcon,
    CloudArrowDownIcon,
    TableCellsIcon,
    ChatBubbleBottomCenterTextIcon
} from '@heroicons/vue/24/outline'
import { ChevronDownIcon, MagnifyingGlassIcon } from '@heroicons/vue/20/solid'
import smuLogo from '@/assets/icons/smulogo.svg'
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import axios from 'axios'

const userStore = useUserStore()
const route = useRoute()

const avata = ref<string | null>(null)
const username = ref<string>('用户名')

const fetchUser = async () => {
    try {
        const response = await axios.get('http://localhost:8080/api/user', {
            headers: {
                Authorization: userStore.token
            }
        })
        return response.data.data
    } catch (error) {
        console.error('Error fetching user data:', error)
        return null
    }
}

const fetchUserPict = async (etag: string) => {
    try {
        const response = await axios.get(
            'http://localhost:8080/api/cloudStorage/download',
            {
                headers: {
                    Authorization: userStore.token
                },
                params: {
                    etag: etag
                }
            }
        )
        return response.data.data
    } catch (error) {
        console.error('Error fetching user picture:', error)
        return null
    }
}

const navigation = ref([
    { name: '主页', href: '/home', icon: HomeIcon, current: true },
    { name: '课程', href: '/course', icon: TableCellsIcon, current: false },
    { name: '作业', href: '/homework', icon: PencilSquareIcon, current: false },
    { name: '考试', href: '/exam', icon: BookOpenIcon, current: false },
    { name: '日历', href: '/calendar', icon: CalendarIcon, current: false },
    { name: '助教', href: '/robot', icon: UserCircleIcon, current: false },
    {
        name: '云盘',
        href: '/cloudstorage',
        icon: CloudArrowDownIcon,
        current: false
    },
    {
        name: '讨论',
        href: '/discussion',
        icon: ChatBubbleBottomCenterTextIcon,
        current: false
    }
])

// 定义“我的小组”列表数据结构
interface GroupDiscussionList {
    id: number
    name: string
    href: string
    initial: string
    current: boolean
}

const teams = ref<GroupDiscussionList[]>([])

const fetchGroupDiscussionList = async (): Promise<GroupDiscussionList[]> => {
    try {
        const response = await axios.post<GroupDiscussionList[]>(
            'http://10.10.142.226/api/groupdiscussion'
        )
        return response.data.slice(0, 3) // 只获取前三个小组
    } catch (error) {
        console.error('Error fetching group discussions list:', error)
        throw error
    }
}

onMounted(async () => {
    try {
        const userData = await fetchUser()
        if (userData) {
            username.value = userData.username || '用户名'
            userStore.setRole(userData.role)
        }

        if (userData?.userpict) {
            const userPictureUrl = await fetchUserPict(userData.userpict)
            if (userPictureUrl) {
                avata.value = userPictureUrl
            }
        }

        // 获取小组讨论列表数据
        const groupData = await fetchGroupDiscussionList()
        teams.value = groupData
    } catch (error) {
        console.error('Error loading data:', error)
    }
})

const userNavigation = [
    { name: '个人资料', href: '#' },
    { name: '登出', href: '#' }
]

const sidebarOpen = ref(false)

const updateCurrentPage = () => {
    navigation.value.forEach((item) => {
        item.current = route.path.split('/')[1] === item.href.split('/')[1]
    })
}

watch(() => route.path, updateCurrentPage, { immediate: true })
</script>
