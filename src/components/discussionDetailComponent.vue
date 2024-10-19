<template>
    <div class="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl md:col-span-2">
      <div class="px-4 py-6 sm:p-8">
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            {{ discussion.title }}
          </h2>
          <span :class="[
            discussion.status ? 'bg-green-50 text-green-700 ring-green-600/20' : 'bg-red-50 text-red-700 ring-red-600/20',
            'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset'
          ]">
            {{ discussion.status ? 'Open' : 'Closed' }}
          </span>
        </div>
        
        <div class="mt-2 flex items-center text-sm text-gray-500">
          <img class="mr-2 h-10 w-10 rounded-full" :src="discussion.author.imageUrl" :alt="discussion.author.name">
          <span>Posted by <a :href="discussion.author.href" class="font-medium text-gray-900">{{ discussion.author.name }}</a></span>
          <span class="mx-2">•</span>
          <time :datetime="discussion.dataTime.toISOString()">{{ formatDate(discussion.dataTime) }}</time>
        </div>
  
        <div class="mt-6 text-sm text-gray-700">
          <p>{{ discussion.content }}</p>
        </div>
  
        <div class="mt-6 flex items-center">
          <ChatBubbleLeftIcon class="h-5 w-5 text-gray-400" />
          <span class="ml-2 text-sm text-gray-500">{{ discussion.comments.length }} comments</span>
        </div>
      </div>
  
      <div class="px-4 py-6 sm:p-8 border-t border-gray-100">
        <h3 class="text-lg font-medium text-gray-900">Comments</h3>
        <ul role="list" class="mt-6 space-y-6">
          <li v-for="comment in discussion.comments" :key="comment.id" class="relative flex gap-x-4">
            <div class="absolute left-0 top-0 flex w-6 justify-center -bottom-6">
              <div class="w-px bg-gray-200"></div>
            </div>
            <img :src="comment.author.imageUrl" :alt="comment.author.name" class="relative mt-3 h-6 w-6 flex-none rounded-full bg-gray-50" />
            <div class="flex-auto rounded-md p-3 ring-1 ring-inset ring-gray-200">
              <div class="flex justify-between gap-x-4">
                <div class="py-0.5 text-xs leading-5 text-gray-500">
                  <span class="font-medium text-gray-900">{{ comment.author.name }}</span> commented
                </div>
                <time :datetime="comment.dataTime.toISOString()" class="flex-none py-0.5 text-xs leading-5 text-gray-500">{{ formatDate(comment.dataTime) }}</time>
              </div>
              <p class="text-sm leading-6 text-gray-500">{{ comment.content }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ChatBubbleLeftIcon } from '@heroicons/vue/24/outline'
  
  interface Author {
    href: string;
    name: string;
    imageUrl: string;
  }
  
  interface Comment {
    id: number;
    author: Author;
    content: string;
    dataTime: Date;
  }
  
  interface Discussion {
    id: number;
    title: string;
    author: Author;
    href: string;
    content: string;
    dataTime: Date;
    status: boolean;
    comments: Comment[];
  }
  
  const props = defineProps<{
    discussion: Discussion
  }>()
  
  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    }).format(date)
  }
  </script>