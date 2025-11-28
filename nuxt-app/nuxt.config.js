// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  // SSR 配置
  ssr: true,
  
  // 繁體中文本地化
  htmlAttrs: {
    lang: 'zh-TW'
  },
  
  // 模組
  modules: [
    '@pinia/nuxt'
  ],
  
  // 運行時配置
  runtimeConfig: {
    public: {
      appName: '日語沉浸式學習平台'
    }
  }
})
