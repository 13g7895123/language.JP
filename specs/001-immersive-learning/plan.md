# 實作計畫：日語沉浸式學習平台

**分支**: `001-immersive-learning` | **日期**: 2025-11-27 | **規格**: [spec.md](./spec.md)
**輸入**: 功能規格書來自 `/specs/001-immersive-learning/spec.md`

## 摘要

建立一個日語沉浸式學習網站，核心功能為「句子→文法→單字」的學習流程。使用者透過對話句子學習日文，可點擊詞彙查看文法解析和單字卡。系統提供50音入門課程協助初學者，並具備複習功能和文化情境學習。

技術方案採用 Nuxt 3 框架（啟用 SSR 伺服器端渲染），使用 JavaScript（非 TypeScript），資料透過 Composables 統一管理，目前儲存於 LocalStorage，預留 useApi composable 供未來後端整合。

## 技術背景

**語言/版本**: JavaScript (ES2022+), Node.js 20.x  
**主要依賴**: Nuxt 3.x (SSR mode), Vue 3.x, Pinia (狀態管理)  
**儲存**: LocalStorage (目前), 預留 API 介面供未來後端整合  
**測試**: Vitest (單元測試), Playwright (E2E 測試)  
**目標平台**: 現代瀏覽器 (Chrome, Firefox, Safari, Edge 最新兩版)  
**專案類型**: Web 應用程式 (SSR + Hydration)  
**效能目標**: 頁面載入 < 3秒 (3G 網路), 互動回應 < 200ms  
**約束條件**: 離線可用 (PWA), 啟用 SSR 渲染, 注意 server/client hydration 一致性  
**規模/範圍**: MVP 階段約 10-15 頁面, 初期內建約 100 個對話句子

## Constitution Check

*門檻: 必須在 Phase 0 研究前通過。Phase 1 設計後重新檢查。*

| 原則 | 狀態 | 說明 |
|------|------|------|
| I. 程式碼品質卓越 | ✅ 通過 | Composables 架構確保單一職責; ESLint 確保程式碼品質 |
| II. 測試標準 | ⚠️ 需注意 | 需確保 Vitest 覆蓋率達 80%; E2E 測試涵蓋主要使用者流程; 測試任務將於實作階段逐步加入 |
| III. 使用者體驗一致性 | ✅ 通過 | 統一的 Composable 資料管理確保 UI 一致性; 錯誤訊息使用繁體中文 |
| IV. 效能需求 | ✅ 通過 | SSR 模式 + PWA 離線支援滿足效能目標; 需建立效能基準測試 |
| V. 本地化與文件語言 | ✅ 通過 | 所有文件、UI、錯誤訊息使用繁體中文 (zh-TW) |

**Type Safety 例外說明**: 使用者明確要求不使用 TypeScript，改以 JSDoc 註解和 PropTypes 驗證確保型別安全，並透過 ESLint 規則強化程式碼品質。

## 專案結構

### 文件 (本功能)

```text
specs/001-immersive-learning/
├── plan.md              # 本文件 (/speckit.plan 指令輸出)
├── research.md          # Phase 0 輸出 (/speckit.plan 指令)
├── data-model.md        # Phase 1 輸出 (/speckit.plan 指令)
├── quickstart.md        # Phase 1 輸出 (/speckit.plan 指令)
├── contracts/           # Phase 1 輸出 (/speckit.plan 指令)
└── tasks.md             # Phase 2 輸出 (/speckit.tasks 指令 - 非由 /speckit.plan 建立)
```

### 原始碼 (專案根目錄)

```text
nuxt.config.js           # Nuxt 設定 (ssr: true)
app.vue                  # 應用程式根元件
pages/
├── index.vue            # 首頁/學習儀表板
├── lesson/
│   └── [id].vue         # 對話句子學習頁
├── kana/
│   ├── index.vue        # 50音課程首頁
│   └── practice.vue     # 50音練習頁
├── review/
│   └── index.vue        # 複習模式頁
├── scenarios/
│   ├── index.vue        # 文化情境列表
│   └── [id].vue         # 情境詳情頁
├── profile/
│   └── index.vue        # 個人資訊/學習統計
├── auth/
│   ├── login.vue        # 登入頁
│   └── register.vue     # 註冊頁 (含程度評估問卷)
└── settings.vue         # 設定頁

components/
├── common/
│   ├── AudioPlayer.vue      # 音頻播放元件
│   ├── LoadingSpinner.vue   # 載入指示器
│   └── ErrorMessage.vue     # 錯誤訊息元件
├── lesson/
│   ├── SentenceCard.vue     # 對話句子卡片
│   ├── GrammarDetail.vue    # 文法詳解面板
│   ├── VocabCard.vue        # 單字卡元件
│   └── WordHighlight.vue    # 可點擊詞彙元件
├── kana/
│   ├── KanaTable.vue        # 50音表格
│   ├── KanaCard.vue         # 單一假名卡片
│   ├── StrokeAnimation.vue  # 筆順動畫
│   └── KanaQuiz.vue         # 50音測驗
├── review/
│   ├── ReviewCard.vue       # 複習卡片
│   └── ProgressChart.vue    # 進度圖表
└── scenarios/
    ├── ScenarioCard.vue     # 情境卡片
    └── CultureNote.vue      # 文化說明

composables/
├── useApi.js                # API 介面 (目前為 LocalStorage 實作, 預留後端整合)
├── useAuth.js               # 認證管理
├── useUser.js               # 使用者資料管理
├── useLessons.js            # 對話句子資料管理 (Sentence)
├── useVocab.js              # 單字資料管理
├── useGrammar.js            # 文法資料管理
├── useKana.js               # 50音資料管理
├── useProgress.js           # 學習進度管理
├── useReview.js             # 複習功能管理
├── useScenarios.js          # 文化情境管理
├── useOffline.js            # 離線模式管理
└── useStorage.js            # 儲存抽象層 (LocalStorage ↔ API 切換)

stores/
├── auth.js                  # 認證狀態 (Pinia)
├── user.js                  # 使用者狀態
├── lessons.js               # 課程狀態
└── progress.js              # 進度狀態

assets/
├── css/
│   └── main.css             # 全域樣式
├── audio/                   # 音頻檔案
├── images/                  # 情境圖片
└── data/                    # 內建學習內容 (JSON)
    ├── kana.json            # 50音資料
    ├── sentences.json       # 對話句子
    ├── vocabulary.json      # 單字庫
    ├── grammar.json         # 文法規則
    └── scenarios.json       # 文化情境

utils/
├── validators.js            # 資料驗證工具
├── formatters.js            # 格式化工具
└── constants.js             # 常數定義

tests/
├── unit/
│   ├── composables/         # Composable 單元測試
│   └── components/          # 元件單元測試
└── e2e/
    ├── lesson-flow.spec.js  # 學習流程 E2E
    ├── kana-course.spec.js  # 50音課程 E2E
    └── review.spec.js       # 複習功能 E2E
```

**結構決策**: 採用 Nuxt 3 標準目錄結構，以 `composables/` 統一管理所有資料存取邏輯。`useStorage.js` 作為低層儲存抽象層，負責 LocalStorage 讀寫與 SSR 安全檢查；`useApi.js` 作為業務邏輯介面層，預留完整的 RESTful API 定義，目前回傳模擬資料，未來可無縫切換至真實後端。

## 複雜度追蹤

| 違規項目 | 必要原因 | 拒絕更簡單方案的理由 |
|----------|----------|----------------------|
| 不使用 TypeScript | 使用者明確要求 | 改以 JSDoc + ESLint 確保程式碼品質 |
| Pinia 狀態管理 | 跨元件狀態共享需求 (認證、進度) | Vue 3 provide/inject 在大型應用中難以維護 |
