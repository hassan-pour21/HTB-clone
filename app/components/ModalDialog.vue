<script setup lang="ts">
import { ref } from 'vue'
import { Dialog, DialogOverlay, DialogTitle, DialogDescription, DialogPanel} from '@headlessui/vue'

const open = ref(false)

function openModal() { open.value = true }
function closeModal() { open.value = false }
</script>

<template>
  <button @click="openModal" class="bg-htb-accent px-4 py-2 rounded text-black">
    Open Modal
  </button>

  <Transition
    enter="transition ease-out duration-200"
    enter-from="opacity-0 scale-95"
    enter-to="opacity-100 scale-100"
    leave="transition ease-in duration-150"
    leave-from="opacity-100 scale-100"
    leave-to="opacity-0 scale-95"
  >
    <Dialog v-model:open="open" class="fixed inset-0 z-50 flex items-center justify-center">
      <DialogOverlay class="fixed inset-0 bg-black/50" />

      <DialogPanel class="bg-htb-surface p-6 rounded-lg max-w-md mx-auto z-50">
        <DialogTitle class="text-xl font-bold text-white">Modal Title</DialogTitle>
        <DialogDescription class="mt-2 text-htb-muted">
          Accessible description goes here.
        </DialogDescription>
        <div class="mt-4 flex justify-end">
          <button @click="closeModal" class="px-4 py-2 border rounded hover:bg-htb-bg">Close</button>
        </div>
      </DialogPanel>
    </Dialog>
  </Transition>
</template>
