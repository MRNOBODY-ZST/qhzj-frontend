<template>
  <img v-if="iconPath" :src="iconPath" :alt="fileName || folderName || languageId" />
</template>

<script lang="ts">
import { defineComponent, type PropType, computed, ref, onMounted } from 'vue'
import { generateManifest, type Manifest, type ManifestConfig } from 'material-icon-theme'

export default defineComponent({
  name: 'MaterialIcon',
  props: {
    fileName: String,
    folderName: String,
    isOpen: Boolean,
    languageId: String,
    theme: {
      type: String as PropType<'light' | 'highContrast'>,
      default: undefined
    }
  },
  setup(props) {
    const manifest = ref<Manifest | null>(null)

    onMounted(() => {
      const config: ManifestConfig = {
        activeIconPack: 'vue',
        hidesExplorerArrows: false
      }

      manifest.value = generateManifest(config)
    })

    const getIconName = computed((): string => {
      if (!manifest.value) return ''

      let iconName = ''
      const themeManifest: Manifest = props.theme
        ? manifest.value[props.theme] || manifest.value
        : manifest.value

      if (props.fileName) {
        const extension = props.fileName.split('.').pop() || ''
        iconName =
          themeManifest.fileExtensions?.[extension] ||
          themeManifest.fileNames?.[props.fileName] ||
          themeManifest.file ||
          ''
      } else if (props.folderName) {
        iconName = props.isOpen
          ? themeManifest.folderNamesExpanded?.[props.folderName] ||
            themeManifest.folderExpanded ||
            ''
          : themeManifest.folderNames?.[props.folderName] || themeManifest.folder || ''
      } else if (props.languageId) {
        iconName = themeManifest.languageIds?.[props.languageId] || themeManifest.file || ''
      }

      return iconName
    })

    const iconPath = computed(() => {
      if (!manifest.value || !getIconName.value) return '';

      const iconDefinition = manifest.value.iconDefinitions?.[getIconName.value];
      if (!iconDefinition) return '';

      // Extract just the file name from the iconPath
      const iconFileName = iconDefinition.iconPath.split('/').pop();
      
      // Construct the full path to the icon in node_modules
      return `/node_modules/material-icon-theme/icons/${iconFileName}`;
    });

    return { iconPath }
  }
})
</script>
