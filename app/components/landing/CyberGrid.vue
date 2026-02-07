<template>
  <canvas ref="canvas" class="fixed inset-0 -z-10"></canvas>
</template>

<script setup>
const canvas = ref(null)

onMounted(() => {
  const c = canvas.value
  const ctx = c.getContext('2d')
  const resize = () => {
    c.width = window.innerWidth
    c.height = window.innerHeight
  }
  resize()
  window.addEventListener('resize', resize)

  function draw() {
    ctx.clearRect(0,0,c.width,c.height)
    ctx.strokeStyle = 'rgba(159,239,0,0.05)'
    for (let x = 0; x < c.width; x += 40)
      for (let y = 0; y < c.height; y += 40)
        ctx.strokeRect(x, y, 40, 40)
    requestAnimationFrame(draw)
  }
  draw()
})
</script>
