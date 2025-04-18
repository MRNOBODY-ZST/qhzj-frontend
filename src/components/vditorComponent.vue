<template>
  <div ref="editor" class="border border-gray-200 rounded-md overflow-hidden"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, defineProps, defineEmits } from 'vue'
import Vditor from 'vditor'
import 'vditor/dist/index.css'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '请输入内容...'
  }
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const editor = ref<HTMLElement | null>(null)
let vditor: Vditor

onMounted(() => {
  if (editor.value) {
    vditor = new Vditor(editor.value, {
      cache: {
        id: 'vditor'
      },
      width: '100%',
      height: 240,
      mode: 'ir',
      placeholder: props.placeholder,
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
        emit('update:modelValue', value)
      },
      after: () => {
        if (props.modelValue) {
          vditor.setValue(props.modelValue)
        }
      }
    })
  }
})

// 监听外部值变化
watch(() => props.modelValue, (newVal) => {
  if (vditor && newVal !== vditor.getValue()) {
    vditor.setValue(newVal)
  }
})
</script>
