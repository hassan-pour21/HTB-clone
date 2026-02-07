<script setup>
const lines = [
  '$ nmap -sV 10.10.10.10',
  'PORT 22/tcp open ssh',
  'PORT 80/tcp open http',
  '[+] Root access achieved',
]

const output = ref('')
let i = 0

onMounted(() => {
  const interval = setInterval(() => {
    if (i < lines.length) {
      output.value += lines[i] + '\n'
      i++
    } else {
      clearInterval(interval)
    }
  }, 800)
})
</script>

<template>
  <section class="min-h-screen flex justify-self-center items-center relative">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 class="text-6xl font-bold leading-tight">
            Learn cybersecurity<br />
            <span class="htb-green">by doing real hacking</span>
          </h1>

          <p class="mt-6 text-gray-400 text-lg max-w-xl">
            The leading platform to train ethical hackers and cybersecurity professionals.
          </p>

          <div class="mt-8 flex gap-4">
            <button class="btn bg-[var(--htb-green)] text-black px-8">Start Free</button>
            <button class="btn btn-outline border-gray-600">View Labs</button>
          </div>
        </div>

        <!-- Visual Panel -->
        <div class="htb-card p-6 font-mono text-green-400 bg-black shadow-xl">
          <pre>$ exploit.py</pre>
          <pre>[+] Shell acquired</pre>
          <pre>[+] Escalating privileges...</pre>
          <pre class="htb-green">root@target:/#</pre>
        </div>
      </div>
  </section>
</template>
