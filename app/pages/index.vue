<script setup>
useSeoMeta({
  title: 'Learn Cybersecurity | Hack The Box',
  description: 'Hands-on labs and guided learning paths.',
})
</script>
<template>
  <section class="hero min-h-screen bg-base-200">
    <div class="hero-content text-center">
      <div class="max-w-xl">
        <h1 class="text-5xl font-bold text-primary">
          Learn Cybersecurity by Doing
        </h1>
        <p class="py-6 text-base-content/80">
          Hack The Box gives you hands-on labs, real-world scenarios, and
          guided paths to master offensive and defensive security.
        </p>
        <div class="flex justify-center gap-4">
          <NuxtLink to="/signup" class="btn btn-primary">
            Get Started
          </NuxtLink>
          <NuxtLink to="/academy" class="btn btn-outline">
            Explore Academy
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>

  <section class="py-20 bg-base-100">
    <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
      <div class="card bg-base-200 shadow">
        <div class="card-body">
          <h3 class="card-title">Real Labs</h3>
          <p>Practice on vulnerable machines and real attack paths.</p>
        </div>
      </div>
      <div class="card bg-base-200 shadow">
        <div class="card-body">
          <h3 class="card-title">Structured Paths</h3>
          <p>Guided learning for beginners to professionals.</p>
        </div>
      </div>
      <div class="card bg-base-200 shadow">
        <div class="card-body">
          <h3 class="card-title">Cert-Ready</h3>
          <p>Prepare for industry-recognized certifications.</p>
        </div>
      </div>
    </div>
  </section>

  <PricingSection />
</template>
