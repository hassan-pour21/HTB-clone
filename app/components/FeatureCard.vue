<template>
  <NuxtLink :to="link" class="block p-6 bg-gray-800 text-white rounded hover:bg-gray-700 transition">
    <h3 class="text-xl font-bold">{{ title }}</h3>
    <p class="mt-2">{{ text }}</p>
  </NuxtLink>
</template>

<script setup>
defineProps({
  title: String,
  text: String,
  link: String
})
</script>
