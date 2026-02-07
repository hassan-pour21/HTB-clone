<template>
  <section class="px-10 py-16">
    <h2 class="text-3xl font-bold mb-10">Platform Features</h2>

    <div class="grid md:grid-cols-3 gap-8">
      <div class="htb-card p-6 htb-glow" v-for="f in features" :key="f.title">
        <h3 class="font-bold text-xl htb-green">{{ f.title }}</h3>
        <p class="text-gray-400 mt-3">{{ f.desc }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  { title: 'Hands-on Labs', desc: 'Realistic penetration testing environments.' },
  { title: 'Guided Paths', desc: 'Structured learning from beginner to expert.' },
  { title: 'Certifications', desc: 'Industry-recognized cybersecurity certs.' },
]
</script>
