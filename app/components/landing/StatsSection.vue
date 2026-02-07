<template>
  <section class="grid grid-cols-2 md:grid-cols-4 gap-8 px-10 py-16">
        <div v-for="s in stats" :key="s.label" class="htb-card p-6 text-center">
            <p class="text-3xl font-bold htb-green">{{ s.value }}</p>
            <p class="text-gray-400 mt-2">{{ s.label }}</p>
        </div>
  </section>
</template>

<script setup>
import Container from '../ui/Container.vue';
const stats = [
  { value: '3M+', label: 'Users' },
  { value: '500+', label: 'Labs' },
  { value: '200+', label: 'Machines' },
  { value: '100+', label: 'Certifications' },
]
</script>
