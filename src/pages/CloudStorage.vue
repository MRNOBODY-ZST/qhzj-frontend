<template>
  <TemplatePage> 
    <FileGridList>
        
    </FileGridList>
  </TemplatePage>
</template>

<script setup lang="ts">
import TemplatePage from '@/pages/Template.vue'
import FileGridList from '@/components/FileGridList.vue'
import { generateManifest, availableIconPacks, type IconPackValue } from 'material-icon-theme'
import {} from 'material-icon-theme'

const iconPacks: Array<IconPackValue> = availableIconPacks

console.log('Available icon packs:', iconPacks)
const iconManifest = generateManifest().fileExtensions

console.log('Generated icon manifest:', iconManifest)
</script>
