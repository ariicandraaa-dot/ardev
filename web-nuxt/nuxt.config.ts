export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  css: ['~/assets/main.css'],
  runtimeConfig: { public: { apiUrl: 'http://localhost:8000' } },
  app: { head: { title: 'Portfolio — Software Engineer', htmlAttrs: { lang: 'id' } } },
});
