import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    dark: true,
  }),
  actions: {
    init() {
      const saved = localStorage.getItem('theme')
      if (saved) this.dark = saved === 'dark'
    },
    toggle() {
      this.dark = !this.dark
      localStorage.setItem('theme', this.dark ? 'dark' : 'light')
    },
  },
})
