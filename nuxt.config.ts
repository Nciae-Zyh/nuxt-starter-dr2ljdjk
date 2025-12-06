// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: {enabled: true},
  modules: [
    // '@nuxt/hints',
    'nuxt-vue3-google-signin'
  ],
  googleSignIn: {
    clientId: '463658926746-4b6ih0q4us4q3v2faavv0f4jl5e0tgn4.apps.googleusercontent.com',
  },
});
