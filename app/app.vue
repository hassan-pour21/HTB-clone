<script setup lang="ts">
import { useThemeStore } from '~/stores/theme'
import { onMounted, watch } from 'vue'

const theme = useThemeStore()

onMounted(() => {
  // Initialize theme AFTER mount
  watch(
    () => theme.dark,
    (isDark) => {
      document.documentElement.setAttribute(
        'data-theme',
        isDark ? 'dark' : 'light'
      )
    },
    { immediate: true }
  )
})
</script>

<template>
  <BackgroundGrid />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
