import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | { id: string; email: string },
    loggedIn: false,
  }),
  actions: {
    login(email: string) {
      this.user = { id: '1', email }
      this.loggedIn = true
    },
    logout() {
      this.user = null
      this.loggedIn = false
    },
  },
})
