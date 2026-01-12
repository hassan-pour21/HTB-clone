<script setup lang="ts">
import { useThemeStore } from '~/stores/theme'
const theme = useThemeStore()
</script>

<template>
  <header class="navbar bg-htb-bg border-b border-htb-border text-white p-4">
    <div class="navbar-start">
      <NuxtLink to="/" class="text-xl font-bold text-htb-accent">
        Hack The Box
      </NuxtLink>
    </div>

    <div class="navbar-center hidden lg:flex">
      <ul class="menu menu-horizontal px-1 gap-4">
        <li><NuxtLink to="/products">Products</NuxtLink></li>
        <li><NuxtLink to="/solutions">Solutions</NuxtLink></li>
        <li><NuxtLink to="/academy">Academy</NuxtLink></li>
        <li><NuxtLink to="/pricing">Pricing</NuxtLink></li>
      </ul>
    </div>

    <div class="navbar-end gap-2">
      <button class="btn btn-outline btn-sm">Login</button>
      <button class="btn btn-primary btn-sm">Get Started</button>

      <label class="swap swap-rotate">
        <input type="checkbox" @change="theme.toggle()" />
        <span class="swap-on">☀</span>
        <span class="swap-off">🌙</span>
      </label>
    </div>
  </header>
</template>
