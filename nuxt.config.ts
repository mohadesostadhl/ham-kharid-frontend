import process from 'node:process'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-27',
  ssr: false,
  devtools: { enabled: false },
  css: [
    '@fontsource/vazirmatn/400.css',
    '@fontsource/vazirmatn/500.css',
    '@fontsource/vazirmatn/600.css',
    '@fontsource/vazirmatn/700.css',
    '~/assets/main.css',
    '~/assets/business-motion.css',
    '~/assets/business-art.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'fa', dir: 'rtl' },
      title: 'هم‌خرید | با هم، به‌صرفه‌تر',
      meta: [
        {
          name: 'description',
          content: 'جشنواره‌های محدود برندها؛ خرید مصرف‌کننده با تعداد کم و قیمت عمده.',
        },
      ],
    },
  },
  routeRules: {
    ...(process.env.API_UPSTREAM ||
    (process.env.NODE_ENV === 'development' ? 'http://127.0.0.1:8000' : '')
      ? { '/api/**': { proxy: `${process.env.API_UPSTREAM || 'http://127.0.0.1:8000'}/api/**` } }
      : {}),
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE_URL || '/api',
    },
  },
  typescript: { strict: true },
})
