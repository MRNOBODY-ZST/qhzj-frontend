<template>
    <div ref="editor"></div>  
  </template>
  
  <script lang="ts">
  import { defineComponent, onMounted, ref } from 'vue'
  import Vditor from 'vditor'
  import 'vditor/dist/index.css'
  
  export default defineComponent({
    name: 'VditorEditor',
    setup() {
      const editor = ref<HTMLElement | null>(null)
      let vditor: Vditor
      onMounted(() => {
        if (editor.value) {
          vditor = new Vditor(editor.value, {
            cache: {  
             id: 'vditor' 
            },  
            width: 810,
            height: 240,
            mode: 'ir',
            placeholder: '请输入内容...',
            toolbar: [
              'emoji',
              'headings',
              'bold',
              'italic',
              'strike',
              'link',
              '|',
              'list',
              'ordered-list',
              'check',
              'outdent',
              'indent',
              '|',
              'quote',
              'line',
              'code',
              'inline-code',
              'insert-before',
              'insert-after',
              '|',
              'upload',
              'table',
              '|',
              'undo',
              'redo',
              '|',
              'fullscreen',
              'edit-mode',
              {
                name: 'more',
                toolbar: [
                  'both',
                  'code-theme',
                  'content-theme',
                  'export',
                  'outline',
                  'preview'
                ]
              }
            ],
            input: (value: string) => {  
            console.log('内容更新:', value)  
            },  
            after: () => {
              console.log('Vditor 初始化完成')
            }
          })
        }
      })
      // 如果需要在组件中访问vditor实例,可以返回一个方法
      const getVditor = () => vditor
      return {
        editor,
        getVditor
      }
    }
  })
  </script>
  