<script setup lang="ts">
const email = ref('')
const password = ref('')
const error = ref('')

async function submit() {
  error.value = ''
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value },
    })
    navigateTo('/dashboard')
  } catch {
    error.value = 'Invalid credentials'
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200">
    <div class="card bg-base-100 w-96 shadow">
      <div class="card-body">
        <h2 class="card-title">Login</h2>

        <input class="input input-bordered" v-model="email" placeholder="Email" />
        <input
          type="password"
          class="input input-bordered"
          v-model="password"
          placeholder="Password"
        />

        <p v-if="error" class="text-error text-sm">{{ error }}</p>

        <button class="btn btn-primary mt-4" @click="submit">
          Login
        </button>
      </div>
    </div>
  </div>
</template>
