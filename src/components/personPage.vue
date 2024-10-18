<template>
    <templatePage>
       <StatusComponent ></StatusComponent>
       <GridListComponent :files="files"></GridListComponent>
    </templatePage>
</template>

<script setup lang="ts">
import templatePage from './templatePage.vue';
import StatusComponent from './statusComponent.vue';
import GridListComponent from './gridListComponent.vue';

interface File 
    {
        title:string,
        size:string,
        source:string
    }
    const files:File[] = [
    {
      title: 'IMG_4985.HEIC',
      size: '3.9 MB',
      source:
        'https://images.unsplash.com/photo-1582053433976-25c00369fc93?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=512&q=80',
    } 
]
</script>

<script>
</script>