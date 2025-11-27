# 研究報告：日語沉浸式學習平台

**功能分支**: `001-immersive-learning`  
**建立日期**: 2025-11-27

## 研究摘要

本文件記錄 Phase 0 研究階段的技術決策和最佳實踐發現，解決技術背景中的所有待澄清項目。

---

## 1. Nuxt 3 SPA 模式配置

### 決策
使用 Nuxt 3 的純客戶端渲染模式 (SPA)，完全禁用 SSR。

### 理由
- 避免 server/client hydration 不匹配錯誤
- 簡化部署流程（純靜態檔案）
- 符合使用者要求「禁止有SSR渲染」
- LocalStorage 僅在客戶端可用，SPA 模式避免存取錯誤

### 考慮的替代方案
| 方案 | 評估結果 |
|------|----------|
| SSR + Hydration | 拒絕：增加複雜度，可能產生 hydration 錯誤 |
| Nuxt SSG (靜態生成) | 拒絕：學習內容動態，不適合預渲染 |
| 純 Vue 3 (不用 Nuxt) | 拒絕：失去 Nuxt 的路由、Composables 自動導入等便利 |

### 實作要點
```javascript
// nuxt.config.js
export default defineNuxtConfig({
  ssr: false,
  app: {
    head: {
      htmlAttrs: { lang: 'zh-TW' }
    }
  }
})
```

---

## 2. Composables 資料管理架構

### 決策
所有資料存取透過 Composables 統一管理，建立儲存抽象層。

### 理由
- 單一職責原則：每個 Composable 負責特定領域
- 易於測試：可獨立 mock 儲存層
- 未來擴展：切換至 API 時只需修改 `useStorage.js`
- 避免直接存取 LocalStorage 散落各處

### 架構設計
```
┌─────────────────────────────────────────────────┐
│                   Components                     │
└─────────────────────┬───────────────────────────┘
                      │ 使用
                      ▼
┌─────────────────────────────────────────────────┐
│              Domain Composables                  │
│  (useLessons, useVocab, useKana, useProgress)   │
└─────────────────────┬───────────────────────────┘
                      │ 依賴
                      ▼
┌─────────────────────────────────────────────────┐
│              useStorage (抽象層)                 │
└─────────────────────┬───────────────────────────┘
                      │ 實作
          ┌───────────┴───────────┐
          ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│  LocalStorage   │     │    useApi       │
│   (目前實作)     │     │  (未來實作)     │
└─────────────────┘     └─────────────────┘
```

### 考慮的替代方案
| 方案 | 評估結果 |
|------|----------|
| 直接在元件中存取 LocalStorage | 拒絕：違反 DRY，難以維護和測試 |
| 僅使用 Pinia | 拒絕：Pinia 適合狀態管理，非資料持久化 |
| 使用 VueUse useStorage | 考慮但不採用：需要更細粒度的控制 |

---

## 3. useApi Composable 設計

### 決策
預留完整的 RESTful API 介面，目前回傳模擬資料或操作 LocalStorage。

### 理由
- 符合使用者要求「預留 useApi 的 composable」
- 未來後端就緒時，只需修改實作，不需改動呼叫端
- 保持介面一致性

### 介面設計
```javascript
// composables/useApi.js

/**
 * API 介面 Composable
 * 目前實作：LocalStorage 模擬
 * 未來實作：RESTful API 呼叫
 */
export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase || ''
  
  // 標記是否使用真實 API (目前為 false)
  const useRealApi = ref(false)
  
  /**
   * 通用請求方法
   * @param {string} endpoint - API 端點
   * @param {object} options - 請求選項
   */
  const request = async (endpoint, options = {}) => {
    if (!useRealApi.value) {
      // 目前：回傳模擬資料或操作 LocalStorage
      return mockRequest(endpoint, options)
    }
    
    // 未來：真實 API 呼叫
    // return $fetch(`${baseURL}${endpoint}`, options)
  }
  
  return {
    get: (endpoint) => request(endpoint, { method: 'GET' }),
    post: (endpoint, body) => request(endpoint, { method: 'POST', body }),
    put: (endpoint, body) => request(endpoint, { method: 'PUT', body }),
    delete: (endpoint) => request(endpoint, { method: 'DELETE' }),
    useRealApi
  }
}
```

---

## 4. LocalStorage 資料結構

### 決策
使用命名空間前綴 + JSON 序列化儲存資料。

### 理由
- 避免與其他網站的 LocalStorage 衝突
- JSON 格式支援複雜資料結構
- 易於除錯和匯出

### 資料結構
```javascript
// LocalStorage 鍵值命名規範
const STORAGE_KEYS = {
  USER: 'jp_learn_user',           // 使用者資料
  AUTH: 'jp_learn_auth',           // 認證資訊
  PROGRESS: 'jp_learn_progress',   // 學習進度
  SETTINGS: 'jp_learn_settings',   // 使用者設定
  OFFLINE_QUEUE: 'jp_learn_queue', // 離線操作佇列
  CACHE_LESSONS: 'jp_learn_cache_lessons',   // 快取課程
  CACHE_VOCAB: 'jp_learn_cache_vocab',       // 快取單字
}

// 資料結構範例
const userProgress = {
  version: 1,                    // 資料版本，用於遷移
  lastSyncAt: '2025-11-27T10:00:00Z',
  kana: {
    completed: false,
    score: 0,
    attempts: []
  },
  lessons: {
    'lesson-001': {
      status: 'completed',
      masteryLevel: 0.85,
      lastStudiedAt: '2025-11-27T09:00:00Z',
      reviewDueAt: '2025-11-28T09:00:00Z'
    }
  },
  vocabulary: { /* 類似結構 */ },
  grammar: { /* 類似結構 */ }
}
```

---

## 5. 離線模式與 PWA 實作

### 決策
使用 Nuxt PWA 模組實作離線功能，搭配 Service Worker 快取策略。

### 理由
- 符合規格需求 FR-008「離線模式」
- PWA 提供原生 App 般的使用體驗
- Service Worker 可快取靜態資源和學習內容

### 快取策略
| 資源類型 | 策略 | 說明 |
|----------|------|------|
| 靜態資源 (JS, CSS, 圖片) | Cache First | 優先使用快取 |
| 學習內容 (JSON) | Stale While Revalidate | 快取優先，背景更新 |
| 音頻檔案 | Cache First | 預先下載後離線可用 |
| 使用者進度 | Network First | 優先同步，離線時使用本地 |

### 衝突處理
```javascript
// 最後寫入優先策略
const resolveConflict = (localData, serverData) => {
  const localTime = new Date(localData.updatedAt).getTime()
  const serverTime = new Date(serverData.updatedAt).getTime()
  
  if (localTime > serverTime) {
    // 本地較新，保留本地並推送
    return { winner: 'local', data: localData, needsSync: true }
  } else {
    // 伺服器較新，覆蓋本地
    return { winner: 'server', data: serverData, needsSync: false }
  }
}
```

---

## 6. 避免 SSR/Client 差異錯誤

### 決策
採用多重防護措施避免 hydration 錯誤。

### 最佳實踐

#### 6.1 使用 `<ClientOnly>` 包裝瀏覽器專屬元件
```vue
<template>
  <ClientOnly>
    <AudioPlayer :src="audioUrl" />
    <template #fallback>
      <LoadingSpinner />
    </template>
  </ClientOnly>
</template>
```

#### 6.2 使用 `process.client` 檢查
```javascript
// composables/useStorage.js
export const useStorage = () => {
  const get = (key) => {
    if (!process.client) return null
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  }
  
  const set = (key, value) => {
    if (!process.client) return
    localStorage.setItem(key, JSON.stringify(value))
  }
  
  return { get, set }
}
```

#### 6.3 使用 `onMounted` 執行客戶端邏輯
```javascript
// 在 setup 中
const audioContext = ref(null)

onMounted(() => {
  // AudioContext 僅在客戶端可用
  audioContext.value = new (window.AudioContext || window.webkitAudioContext)()
})
```

#### 6.4 Nuxt 配置確保純 SPA
```javascript
// nuxt.config.js
export default defineNuxtConfig({
  ssr: false,  // 完全禁用 SSR
  nitro: {
    preset: 'static'  // 靜態輸出
  }
})
```

---

## 7. JavaScript (非 TypeScript) 程式碼品質

### 決策
使用 JSDoc 註解 + ESLint 規則確保程式碼品質。

### 理由
- 使用者明確要求「請不要使用 ts」
- JSDoc 提供型別提示（IDE 支援）
- ESLint 可捕捉常見錯誤

### ESLint 配置
```javascript
// .eslintrc.js
module.exports = {
  extends: [
    '@nuxtjs/eslint-config'
  ],
  rules: {
    // 強制函數參數檢查
    'no-unused-vars': 'error',
    // 強制回傳值一致
    'consistent-return': 'error',
    // 禁止隱式型別轉換
    'eqeqeq': ['error', 'always'],
    // 要求 JSDoc 註解
    'require-jsdoc': ['warn', {
      require: {
        FunctionDeclaration: true,
        MethodDefinition: true
      }
    }]
  }
}
```

### JSDoc 範例
```javascript
/**
 * 取得使用者學習進度
 * @param {string} userId - 使用者 ID
 * @returns {Promise<{lessons: Object, vocabulary: Object, kana: Object}>}
 */
export const getUserProgress = async (userId) => {
  // 實作...
}
```

---

## 8. 測試策略

### 決策
使用 Vitest 進行單元測試，Playwright 進行 E2E 測試。

### 理由
- Vitest 與 Vite/Nuxt 整合良好
- Playwright 支援多瀏覽器測試
- 符合 Constitution 要求的 80% 覆蓋率

### 測試範圍
| 類型 | 工具 | 覆蓋範圍 |
|------|------|----------|
| 單元測試 | Vitest | Composables, Utils, 元件邏輯 |
| 元件測試 | @vue/test-utils + Vitest | 獨立元件行為 |
| E2E 測試 | Playwright | 使用者流程 (學習、50音、複習) |

---

## 9. 內建學習內容結構

### 決策
學習內容以 JSON 檔案形式內建於 `/assets/data/`。

### 理由
- 符合規格「系統預先建置內建內容」
- JSON 格式易於維護和擴展
- 可被 PWA 快取供離線使用

### 資料檔案結構
```
assets/data/
├── kana.json           # 50音資料 (46 平假名 + 46 片假名)
├── sentences.json      # 對話句子 (約 100 句)
├── vocabulary.json     # 單字庫 (約 500 詞)
├── grammar.json        # 文法規則 (約 50 條)
└── scenarios.json      # 文化情境 (3-5 個場景)
```

---

## 研究結論

所有技術背景待澄清項目已解決：

| 項目 | 決策 |
|------|------|
| Nuxt SPA 配置 | `ssr: false` + 靜態輸出 |
| 資料管理架構 | Composables + 儲存抽象層 |
| API 預留 | useApi composable 完整介面 |
| 儲存方案 | LocalStorage + 命名空間 + JSON |
| 離線支援 | PWA + Service Worker |
| 避免 SSR 錯誤 | ClientOnly + process.client + onMounted |
| 程式碼品質 | JSDoc + ESLint |
| 測試策略 | Vitest + Playwright |
| 內建內容 | JSON 檔案於 assets/data/ |

**下一步**: Phase 1 設計 - 產生 data-model.md 和 contracts/
