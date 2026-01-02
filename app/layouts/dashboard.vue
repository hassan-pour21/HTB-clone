<template>
  <div class="flex min-h-screen bg-base-200">
    <aside class="w-64 bg-base-300 p-4">
      <ul class="menu gap-2">
        <li><NuxtLink to="/dashboard">Overview</NuxtLink></li>
        <li><NuxtLink to="/dashboard/labs">Labs</NuxtLink></li>
        <li><NuxtLink to="/dashboard/settings">Settings</NuxtLink></li>
      </ul>
    </aside>

    <main class="flex-1 p-6">
      <slot />
    </main>
  </div>
</template>
