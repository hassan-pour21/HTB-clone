export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],
  ssr:true,
  css: ["~/assets/css/htb.css"],

  devtools: { enabled: true },
  app: {
    head: {
      title: 'Hack The Box Clone',
      meta: [
        { name: 'description', content: 'Learn cybersecurity by doing' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
    },
  },
  runtimeConfig: {
    jwtSecret: process.env.JWT_SECRET,
  },
  components : true
})