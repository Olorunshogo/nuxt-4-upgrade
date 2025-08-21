// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxt/icon', '@nuxt/image', 'nuxt-auth-utils'],

  app: {
    head: {
      title: 'Nuxt Authentication',
      charset: 'utf-16',
      viewport: 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes',
      htmlAttrs: {
        lang: 'en'
      },
      link: [
        {  rel: 'icon', type: 'image/jpeg', href: '/favicon.ico' }
      //   { rel: 'icon', type: 'image/x-icon', href: '/favicons/apple-touch-icon.png' },
      //   { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicons/apple-touch-icon.png' },
      //   { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicons/favicon-32x32.png' },
      //   { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicons/favicon-16x16.png' },
      //   { rel: 'manifest', href: '/favicons/site.webmanifest' },
      ],

    },

    pageTransition: {
      name: 'page',
      mode: 'out-in'
    }

  },

  postcss: {
    plugins: {
      autoprefixer: {},
    }
  },

  vite: {
    plugins: [
      tailwindcss()
    ]
  },
  nitro: {
    storage: {
      // db: {
      //   driver: 'fs',
      //   base: './.data/db'
      // }
    }
  }
});