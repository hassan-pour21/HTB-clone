export default defineNuxtRouteMiddleware(async () => {
  const { data, error } = await useFetch('/api/auth/me')

  if (error.value) {
    return navigateTo('/login')
  }
})
