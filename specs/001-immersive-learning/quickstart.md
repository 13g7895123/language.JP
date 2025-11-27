# 日語沉浸式學習平台 - 快速開始指南

## 概述

本指南幫助開發者快速設置並開始開發日語沉浸式學習平台的前端應用。

---

## 系統需求

| 軟體 | 版本 | 說明 |
|------|------|------|
| Node.js | 18.x 或 20.x | LTS 版本 |
| npm | 9.x+ | 隨 Node.js 安裝 |
| Git | 2.x+ | 版本控制 |

---

## 專案設置

### 1. 初始化 Nuxt 專案

```bash
# 建立新的 Nuxt 專案（不使用 TypeScript）
npx nuxi@latest init nihongo-immersive

# 進入專案目錄
cd nihongo-immersive
```

### 2. 配置 nuxt.config.js

```javascript
// nuxt.config.js
export default defineNuxtConfig({
  // 強制 SPA 模式，禁用 SSR
  ssr: false,
  
  devtools: { enabled: true },
  
  // 應用程式設定
  app: {
    head: {
      title: '日語沉浸式學習',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      htmlAttrs: {
        lang: 'zh-TW'
      }
    }
  },
  
  // 元件自動匯入
  components: true,
  
  // 模組
  modules: []
})
```

### 3. 安裝開發依賴

```bash
# 測試框架
npm install -D vitest @vue/test-utils happy-dom

# 程式碼品質
npm install -D eslint eslint-plugin-vue
```

### 4. 配置測試環境

```javascript
// vitest.config.js
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'happy-dom',
    globals: true,
    coverage: {
      reporter: ['text', 'html'],
      exclude: ['node_modules/', 'tests/']
    }
  }
})
```

---

## 專案結構

```
nihongo-immersive/
├── nuxt.config.js          # Nuxt 配置（SPA 模式）
├── vitest.config.js        # 測試配置
├── app.vue                 # 根元件
├── pages/                  # 頁面路由
│   ├── index.vue           # 首頁
│   ├── kana/               # 50音學習
│   │   └── index.vue
│   ├── sentences/          # 句子學習
│   │   ├── index.vue
│   │   └── [id].vue
│   ├── grammar/            # 文法學習
│   │   └── index.vue
│   ├── vocabulary/         # 單字學習
│   │   └── index.vue
│   └── review/             # 複習系統
│       └── index.vue
├── components/             # 共用元件
│   ├── common/             # 通用元件
│   │   ├── AppHeader.vue
│   │   ├── AppFooter.vue
│   │   └── LoadingSpinner.vue
│   ├── kana/               # 50音相關元件
│   │   ├── KanaChart.vue
│   │   └── KanaQuiz.vue
│   ├── sentence/           # 句子相關元件
│   │   ├── SentenceCard.vue
│   │   └── WordHighlight.vue
│   └── review/             # 複習相關元件
│       └── ReviewCard.vue
├── composables/            # 組合式函數
│   ├── useApi.js           # API 呼叫（預留）
│   ├── useStorage.js       # LocalStorage 封裝
│   ├── useKana.js          # 50音邏輯
│   ├── useSentence.js      # 句子邏輯
│   ├── useGrammar.js       # 文法邏輯
│   ├── useVocabulary.js    # 單字邏輯
│   ├── useProgress.js      # 學習進度
│   └── useReview.js        # 複習排程
├── data/                   # 靜態學習資料
│   ├── kana.json           # 50音資料
│   ├── sentences.json      # 句子資料
│   ├── grammar.json        # 文法資料
│   └── vocabulary.json     # 單字資料
├── utils/                  # 工具函數
│   ├── storage.js          # 儲存工具
│   └── helpers.js          # 通用工具
└── tests/                  # 測試檔案
    ├── unit/               # 單元測試
    │   └── composables/
    └── component/          # 元件測試
```

---

## 核心 Composables 範例

### useStorage.js

```javascript
// composables/useStorage.js
const STORAGE_PREFIX = 'nihongo_'

export function useStorage() {
  const get = (key) => {
    const data = localStorage.getItem(STORAGE_PREFIX + key)
    return data ? JSON.parse(data) : null
  }
  
  const set = (key, value) => {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
  }
  
  const remove = (key) => {
    localStorage.removeItem(STORAGE_PREFIX + key)
  }
  
  const clear = () => {
    Object.keys(localStorage)
      .filter(key => key.startsWith(STORAGE_PREFIX))
      .forEach(key => localStorage.removeItem(key))
  }
  
  return { get, set, remove, clear }
}
```

### useApi.js（預留）

```javascript
// composables/useApi.js
// API 預留介面，目前使用 LocalStorage 模擬

export function useApi() {
  const storage = useStorage()
  
  // 模擬 API 延遲
  const simulateDelay = (ms = 100) => 
    new Promise(resolve => setTimeout(resolve, ms))
  
  const get = async (endpoint, params = {}) => {
    await simulateDelay()
    // 未來替換為真實 API 呼叫
    // return await fetch(`${BASE_URL}${endpoint}`, { params })
    return storage.get(endpoint)
  }
  
  const post = async (endpoint, data) => {
    await simulateDelay()
    // 未來替換為真實 API 呼叫
    storage.set(endpoint, data)
    return { success: true }
  }
  
  const put = async (endpoint, data) => {
    await simulateDelay()
    storage.set(endpoint, data)
    return { success: true }
  }
  
  const del = async (endpoint) => {
    await simulateDelay()
    storage.remove(endpoint)
    return { success: true }
  }
  
  return { get, post, put, del }
}
```

---

## 開發指令

```bash
# 啟動開發伺服器
npm run dev

# 執行測試
npm run test

# 執行測試並產生覆蓋率報告
npm run test:coverage

# 建置生產版本
npm run build

# 預覽生產版本
npm run preview

# 程式碼檢查
npm run lint
```

---

## package.json scripts 配置

```json
{
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "preview": "nuxt preview",
    "generate": "nuxt generate",
    "test": "vitest",
    "test:coverage": "vitest run --coverage",
    "lint": "eslint ."
  }
}
```

---

## 驗證設置

### 檢查清單

- [ ] `npm run dev` 成功啟動，無 SSR 錯誤
- [ ] 瀏覽器控制台無 hydration 警告
- [ ] `npm run test` 測試框架正常運作
- [ ] LocalStorage 讀寫正常
- [ ] 響應式設計在各裝置正常顯示

### 常見問題

**Q: 出現 hydration mismatch 錯誤**
A: 確認 `nuxt.config.js` 中 `ssr: false` 設定正確

**Q: Composable 找不到**
A: 確認檔案位於 `composables/` 目錄且命名正確

**Q: LocalStorage 資料遺失**
A: 檢查瀏覽器隱私模式或清除設定

---

## 下一步

1. 完成專案初始化後，執行 `/speckit.tasks` 產生詳細任務清單
2. 依照任務清單開始實作各功能模組
3. 每完成一個功能，執行對應測試確保品質
