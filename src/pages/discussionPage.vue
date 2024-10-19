<template>
    <TemplatePage>
      <h1 class="text-3xl font-bold text-gray-900 my-6">讨论区</h1>
      <DiscussionComponent :discussion="discussions" />
    </TemplatePage>
  </template>
  
  <script setup lang="ts">
  import TemplatePage from '@/pages/Template.vue'
  import DiscussionComponent from '@/components/discussionComponent.vue'
  
var discussions = [
    {
    id: 1,
    title: "Vue 3 和 TypeScript 的最佳实践",
    author: {
      href: "123",
      name: "Michael Foster",
      imageUrl: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    href:"discussion/1",
    commenters:{
      id:"123123",
      href: "123",
      name: "Michael Foster",
      imageUrl: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"


    },
    dataTime: new Date('1995-12-17T03:24:00'),
    totalComments: 2,
    status:true,
  },


 ]
  

  </script>