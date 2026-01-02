<script setup lang="ts">
import { Tab } from '@headlessui/vue'

const tabs = ['Labs', 'Academy', 'CTF']
const selectedTab = ref('Labs')
</script>

<template>
<Tab.Group v-model="selectedTab">
  <Tab.List class="flex space-x-4 border-b border-htb-border">
    <Tab
      v-for="tab in tabs"
      :key="tab"
      class="px-4 py-2 text-sm rounded-t"
      :class="{ 'bg-htb-surface text-white': selectedTab === tab, 'text-htb-muted': selectedTab !== tab }"
    >
      {{ tab }}
    </Tab>
  </Tab.List>

  <Tab.Panels class="mt-4">
    <Tab.Panel v-for="tab in tabs" :key="tab" class="p-4 bg-htb-bg rounded">
      <p>Content for {{ tab }}</p>
    </Tab.Panel>
  </Tab.Panels>
</Tab.Group>
</template>
