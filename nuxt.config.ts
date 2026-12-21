// https://nuxt.com/docs/api/configuration/nuxt-config
const apiBase = process.env.NUXT_API_BASE || 'http://localhost:4000'

const staticPages = [
  '/hakkimizda',
  '/kitabevleri',
  '/about-us',
  '/satis-ve-iade-hakkinda',
  '/gizlilik-politikasi',
  '/kullanim-kosullari',
  '/mesafeli-satis-sozlesmesi',
  '/on-bilgilendirme-formu',
  '/kargo-bilgilendirme',
  '/sik-sorulan-sorular',
  '/kisisel-verilerin-korunmasi',
  '/islem-rehberi'
]

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt', '@nuxt/eslint'],

  typescript: {
    strict: true,
    typeCheck: false,
    tsConfig: {
      compilerOptions: {
        noUncheckedIndexedAccess: true
      }
    }
  },

  components: [{ path: '~/components', pathPrefix: false }],

  css: [
    '@fontsource/open-sans/400.css',
    '@fontsource/open-sans/600.css',
    '@fontsource/open-sans/700.css',
    '@fontsource/roboto-condensed/400.css',
    '@fontsource/roboto-condensed/700.css',
    '~/assets/css/main.css'
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      titleTemplate: '%s | Kültür Kitap Yayınları',
      meta: [
        { name: 'theme-color', content: '#17357f' },
        { name: 'description', content: 'Kültür Kitap Yayınları — klasiklerden çağdaş eserlere, çocuk kitaplarından araştırma dizilerine geniş kitap yelpazesi. (Eğitim amaçlı örnek proje)' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },

  runtimeConfig: {
    apiBase,
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      firebase: {
        apiKey: '',
        authDomain: '',
        projectId: '',
        storageBucket: '',
        messagingSenderId: '',
        appId: ''
      }
    }
  },

  routeRules: {
    // SSR (varsayılan): ana sayfa, listeleme, kategori, kitap/yazar detay, arama, çok satanlar, diziler
    '/': { ssr: true },
    // SSG: içeriği değişmeyen kurumsal ve yasal sayfalar derleme sırasında üretilir
    ...Object.fromEntries(staticPages.map((p) => [p, { prerender: true }])),
    // CSR: kullanıcıya özel sayfalar — sunucuda render edilmez, ortak önbelleğe alınmaz
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis-onay/**': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/admin': { ssr: false },
    '/admin/**': { ssr: false },
    '/uyelik/**': { ssr: false }
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [...staticPages],
      failOnError: true
    }
  },

  experimental: {
    payloadExtraction: true
  }
})
