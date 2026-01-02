<template>
  <footer class="bg-gray-900 text-gray-300 px-6 py-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h4 class="font-bold">Company</h4>
        <NuxtLink to="/about">About</NuxtLink>
        <NuxtLink to="/careers">Careers</NuxtLink>
      </div>
      <div>
        <h4 class="font-bold">Resources</h4>
        <NuxtLink to="/help">Help Center</NuxtLink>
        <NuxtLink to="/blog">Blog</NuxtLink>
      </div>
      <div>
        <h4 class="font-bold">Legal</h4>
        <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
        <NuxtLink to="/terms">Terms of Service</NuxtLink>
      </div>
    </div>
    <div class="mt-8 text-center text-sm">
      &copy; 2026 Hack The Box
    </div>
  </footer>
</template>
