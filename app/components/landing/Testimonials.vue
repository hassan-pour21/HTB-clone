<template>
  <section class="py-20 bg-white">
            <div class="max-w-7xl mx-auto px-6">
      <h2 class="text-4xl font-bold text-center mb-12">
        What People Say
      </h2>

      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="t in testimonials"
          :key="t.name"
          class="p-6 border rounded-xl shadow-sm hover:shadow-md transition"
        >
          <p class="text-gray-700 mb-4">“{{ t.quote }}”</p>
          <div class="flex items-center gap-4">
            <img
              :src="t.avatar"
              class="w-12 h-12 rounded-full object-cover"
              alt=""
            />
            <div>
              <p class="font-semibold">{{ t.name }}</p>
              <p class="text-sm text-gray-500">{{ t.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup>
import Container from '../ui/Container.vue';
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer",
    quote: "This platform completely changed how I build products.",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Ali Rezaei",
    role: "AI Researcher",
    quote: "The labs program is one of the best research environments I’ve seen.",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "Emma Müller",
    role: "Product Designer",
    quote: "Clean UI, fast performance, and excellent developer experience.",
    avatar: "https://i.pravatar.cc/150?img=8",
  },
];
</script>
