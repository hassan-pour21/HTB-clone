<template>
  <section class="py-20 bg-gray-50">
            <div class="max-w-7xl mx-auto px-6">
      <h2 class="text-4xl font-bold text-center mb-12">
        Research Labs & Innovation
      </h2>

      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="lab in labs"
          :key="lab.title"
          class="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
        >
          <div class="text-3xl mb-4">{{ lab.icon }}</div>
          <h3 class="text-xl font-semibold mb-2">{{ lab.title }}</h3>
          <p class="text-gray-600">{{ lab.description }}</p>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup>
import Container from '../ui/Container.vue';

const labs = [
  {
    icon: "🧠",
    title: "AI Systems Lab",
    description: "Building scalable AI infrastructure and research prototypes.",
  },
  {
    icon: "⚙️",
    title: "Systems Engineering Lab",
    description: "High-performance computing, OS, and distributed systems.",
  },
  {
    icon: "🔬",
    title: "Applied Research Lab",
    description: "Industry-driven research with real-world deployments.",
  },
];
</script>
