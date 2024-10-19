<template>
    <TemplatePage>
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl">
          <h1 class="text-3xl font-bold text-gray-900 my-6">讨论区</h1>
          <DiscussionDetailComponent 
            v-if="discussion" 
            :discussion="discussion" 
          />

        </div>
      </div>
    </TemplatePage>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import TemplatePage from '@/pages/Template.vue'
  import DiscussionDetailComponent from '@/components/discussionDetailComponent.vue'
  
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
  
  const route = useRoute()
  const discussion = ref<Discussion | null>(null)
  
  // 模拟从 API 获取数据的函数
  const fetchDiscussion = async (id: string): Promise<Discussion> => {
    // 在实际应用中，这里应该是一个 API 调用
    // await new Promise(resolve => setTimeout(resolve, 1000)) // 模拟网络延迟
    
    return {
      id: parseInt(id),
      title: "Vue 3 和 TypeScript 的最佳实践",
      author: {
        href: "/users/michael-foster",
        name: "Michael Foster",
        imageUrl: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
      },
      href: `/discussion/${id}`,
      content: "Vue 3和TypeScript的组合为开发者提供了强大的工具来构建可维护和可扩展的应用程序。在这篇文章中，我们将探讨一些最佳实践，包括如何有效地使用组合式API、TypeScript类型推断，以及如何组织你的项目结构以充分利用这两种技术。我们还将讨论一些常见的陷阱和如何避免它们。无论你是Vue新手还是经验丰富的开发者，这些建议都将帮助你提高代码质量和开发效率。",
      dataTime: new Date('2023-04-20T10:00:00'),
      status: true,
      comments: [
        {
          id: 1,
          author: {
            href: "/users/john-doe",
            name: "John Doe",
            imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          },
          content: "这篇文章非常有帮助！我特别喜欢关于组合式API的部分。",
          dataTime: new Date('2023-04-20T11:00:00')
        },
        {
          id: 2,
          author: {
            href: "/users/jane-smith",
            name: "Jane Smith",
            imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          },
          content: "我对TypeScript还有些疑问，有人能推荐一些好的学习资源吗？",
          dataTime: new Date('2023-04-20T12:30:00')
        }
      ]
    }
  }
  
  onMounted(async () => {
    const discussionId = route.params.id as string
    discussion.value = await fetchDiscussion(discussionId)
  })
  </script>