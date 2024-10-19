<template>
  <ul role="list" class="divide-y divide-gray-100">
    <li v-for="discussion in discussions" :key="discussion.id" class="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 sm:flex-nowrap">
      <div>
        <p class="text-sm font-semibold leading-6 text-gray-900">
          <a :href="discussion.href" class="hover:underline">{{ discussion.title }}</a>
        </p>
        <div class="mt-1 flex items-center gap-x-2 text-xs leading-5 text-gray-500">
          <p>
            <a :href="discussion.author.href" class="hover:underline">{{ discussion.author.name }}</a>
          </p>
          <svg viewBox="0 0 2 2" class="h-0.5 w-0.5 fill-current">
            <circle cx="1" cy="1" r="1" />
          </svg>
          <p>
            <time :dateTime="discussion.dataTime">{{ discussion.dataTime }}</time>
          </p>
        </div>
      </div>
      <dl class="flex w-full flex-none justify-between gap-x-8 sm:w-auto">
        <div class="flex -space-x-0.5">
          <dt class="sr-only">Commenters</dt>
          <dd v-for="commenter in discussion.commenters" :key="commenter.id">
            <img class="h-6 w-6 rounded-full bg-gray-50 ring-2 ring-white" :src="commenter.imageUrl" :alt="commenter.name" />
          </dd>
        </div>
        <div class="flex w-16 gap-x-2.5">
          <dt>
            <span class="sr-only">Total comments</span>
            <CheckCircleIcon v-if="discussion.status === false" class="h-6 w-6 text-gray-400" aria-hidden="true" />
            <ChatBubbleLeftIcon v-else class="h-6 w-6 text-gray-400" aria-hidden="true" />
          </dt>
          <dd class="text-sm leading-6 text-gray-900">{{ discussion.totalComments }}</dd>
        </div>
      </dl>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ChatBubbleLeftIcon, CheckCircleIcon } from '@heroicons/vue/24/outline'



interface Author {
  href: string | undefined
  name: string
  imageUrl: string
}

interface commenters {
  id: string
  href: string | undefined
  name: string
  imageUrl: string
}

interface Discussion {
  id: number
  title: string
  author: Author
  href: string | undefined
  commenters: commenters[] // 修改为数组
  totalComments: number
  status: boolean
  dataTime: Date
}

interface Props {
  discussions?: Discussion[]
}

const props = withDefaults(defineProps<Props>(), {
  discussions: () => [
    {
      id: 1,
      title: "Vue 3 和 TypeScript 的最佳实践",
      author: {
        href: "123",
        name: "Michael Foster",
        imageUrl: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
      },
      href: "discussion/1",
      commenters: [
        {
          id: "123123",
          href: "123",
          name: "Michael Foster",
          imageUrl: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        }
      ],
      dataTime: new Date('1995-12-17T03:24:00'),
      totalComments: 2,
      status: true,
    }
  ]
})

const formatDate = (date: Date) => {
  return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
}

</script>


