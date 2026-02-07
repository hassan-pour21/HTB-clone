<template>
  <div class="grid-bg"></div>
</template>

<style scoped>
.grid-bg {
  position: fixed;
  inset: 0;
  background:
    linear-gradient(rgba(159,239,0,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(159,239,0,0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
  z-index: 0;
}
</style>
