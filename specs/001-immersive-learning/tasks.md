# Tasks: 日語沉浸式學習平台

**Input**: Design documents from `/specs/001-immersive-learning/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓, quickstart.md ✓

**Tests**: 未明確要求，本任務清單不包含測試任務。如需測試，請另行指定。

**Organization**: 任務依用戶故事分組，每個故事可獨立實作與測試。

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: 可並行執行（不同檔案、無依賴）
- **[Story]**: 所屬用戶故事 (US1, US2, US3, US4)
- 描述包含完整檔案路徑

## Path Conventions

根據 plan.md 專案結構：
- 頁面：`pages/`
- 元件：`components/`
- Composables：`composables/`
- 靜態資料：`assets/data/`
- 工具函數：`utils/`

---

## Phase 1: Setup (專案初始化)

**Purpose**: 建立 Nuxt 3 專案基礎架構

- [ ] T001 使用 `npx nuxi@latest init` 初始化 Nuxt 3 專案
- [ ] T002 配置 nuxt.config.js (ssr: true, SSR 模式, zh-TW)
- [ ] T003 [P] 安裝開發依賴 (vitest, @vue/test-utils, eslint)
- [ ] T004 [P] 配置 .eslintrc.js (ESLint 規則)
- [ ] T005 [P] 配置 vitest.config.js (測試環境)
- [ ] T006 建立 app.vue 根元件
- [ ] T007 [P] 建立 assets/css/main.css 全域樣式

---

## Phase 2: Foundational (基礎架構)

**Purpose**: 所有用戶故事共用的核心架構，必須先完成

**⚠️ 關鍵**: 此階段完成前，不可開始任何用戶故事

### 儲存與 API 抽象層

- [X] T008 建立 composables/useStorage.js (LocalStorage 封裝，加入 process.client 檢查避免 SSR 錯誤)
- [X] T009 建立 composables/useApi.js (API 預留介面，加入 SSR 安全存取)
- [X] T010 [P] 建立 utils/validators.js (資料驗證工具)
- [X] T011 [P] 建立 utils/formatters.js (格式化工具)
- [X] T012 [P] 建立 utils/constants.js (常數定義)

### 認證框架

- [X] T013 建立 composables/useAuth.js (認證管理 Composable)
- [X] T014 建立 stores/auth.js (Pinia 認證狀態)
- [X] T015 [P] 建立 pages/auth/login.vue (登入頁)
- [X] T016 [P] 建立 pages/auth/register.vue (註冊頁含程度評估)

### 使用者管理

- [X] T017 建立 composables/useUser.js (使用者資料管理)
- [X] T018 建立 stores/user.js (Pinia 使用者狀態)
- [X] T019 建立 pages/profile/index.vue (個人資訊頁)
- [X] T020 [P] 建立 pages/settings.vue (設定頁)

### 通用元件

- [X] T021 [P] 建立 components/common/AppHeader.vue (頁首導航)
- [X] T022 [P] 建立 components/common/AppFooter.vue (頁尾)
- [X] T023 [P] 建立 components/common/LoadingSpinner.vue (載入指示器)
- [X] T024 [P] 建立 components/common/ErrorMessage.vue (錯誤訊息)
- [X] T025 [P] 建立 components/common/AudioPlayer.vue (音頻播放，含瀏覽器不支援時的降級處理)

### 進度追蹤基礎

- [X] T026 建立 composables/useProgress.js (學習進度管理)
- [X] T027 建立 stores/progress.js (Pinia 進度狀態)

**Checkpoint**: 基礎架構完成 ✅ - 可開始實作用戶故事

---

## Phase 3: User Story 1 - 透過對話句子學習日文 (Priority: P1) 🎯 MVP

**Goal**: 實作「句子→文法→單字」核心學習流程

**Independent Test**: 使用者可瀏覽對話句子、點擊詞彙查看文法/單字、播放音頻

### 靜態資料準備

- [X] T028 [P] [US1] 建立 assets/data/sentences.json (對話句子資料)
- [X] T029 [P] [US1] 建立 assets/data/vocabulary.json (單字庫資料)
- [X] T030 [P] [US1] 建立 assets/data/grammar.json (文法規則資料)

### Composables

- [X] T031 [US1] 建立 composables/useLessons.js (對話句子資料管理)
- [X] T032 [US1] 建立 composables/useVocab.js (單字資料管理)
- [X] T033 [US1] 建立 composables/useGrammar.js (文法資料管理)
- [X] T034 建立 stores/lessons.js (Pinia 對話句子狀態)

### 元件

- [X] T035 [P] [US1] 建立 components/lesson/SentenceCard.vue (對話句子卡片)
- [X] T036 [P] [US1] 建立 components/lesson/WordHighlight.vue (可點擊詞彙)
- [X] T037 [P] [US1] 建立 components/lesson/GrammarDetail.vue (文法詳解面板)
- [X] T038 [P] [US1] 建立 components/lesson/VocabCard.vue (單字卡元件)

### 頁面

- [X] T039 [US1] 建立 pages/index.vue (首頁/學習儀表板)
- [X] T040 [US1] 建立 pages/lesson/[id].vue (對話句子學習頁)

**Checkpoint**: User Story 1 完成 - 可獨立測試核心學習流程

---

## Phase 4: User Story 2 - 協助不熟悉50音的使用者 (Priority: P1) 🎯 MVP

**Goal**: 提供完整50音入門課程，包含識別、發音、筆順練習

**Independent Test**: 初級使用者可完成50音課程並通過80%測驗

### 靜態資料準備

- [X] T041 [P] [US2] 建立 assets/data/kana.json (50音資料：平假名+片假名)

### Composable

- [X] T042 [US2] 建立 composables/useKana.js (50音資料管理與測驗邏輯)

### 元件

- [X] T043 [P] [US2] 建立 components/kana/KanaTable.vue (50音表格)
- [X] T044 [P] [US2] 建立 components/kana/KanaCard.vue (單一假名卡片)
- [X] T045 [P] [US2] 建立 components/kana/StrokeAnimation.vue (筆順動畫)
- [X] T046 [P] [US2] 建立 components/kana/KanaQuiz.vue (50音測驗)

### 頁面

- [X] T047 [US2] 建立 pages/kana/index.vue (50音課程首頁)
- [X] T048 [US2] 建立 pages/kana/practice.vue (50音練習頁)

### 整合

- [X] T049 [US2] 在 pages/auth/register.vue 加入程度偵測與50音推薦邏輯
- [X] T050 [US2] 在 pages/index.vue 加入50音未完成提示

**Checkpoint**: User Story 2 完成 - 可獨立測試50音課程

---

## Phase 5: User Story 3 - 複習和進度追蹤 (Priority: P2)

**Goal**: 根據遺忘曲線推薦複習內容，提供學習統計

**Independent Test**: 使用者可查看待複習清單和學習統計數據

### Composable

- [ ] T051 [US3] 建立 composables/useReview.js (複習功能與遺忘曲線演算法)

### 元件

- [ ] T052 [P] [US3] 建立 components/review/ReviewCard.vue (複習卡片)
- [ ] T053 [P] [US3] 建立 components/review/ProgressChart.vue (進度圖表)

### 頁面

- [ ] T054 [US3] 建立 pages/review/index.vue (複習模式頁)

### 整合

- [ ] T055 [US3] 在 pages/profile/index.vue 加入學習統計顯示
- [ ] T056 [US3] 在 pages/index.vue 加入待複習提醒

**Checkpoint**: User Story 3 完成 - 可獨立測試複習功能

---

## Phase 6: User Story 4 - 對話互動和文化情境 (Priority: P2)

**Goal**: 提供帶有文化背景的對話場景，幫助理解日本文化

**Independent Test**: 使用者可瀏覽文化情境清單並查看情境詳情

### 靜態資料準備

- [ ] T057 [P] [US4] 建立 assets/data/scenarios.json (文化情境資料)

### Composable

- [ ] T058 [US4] 建立 composables/useScenarios.js (文化情境管理)

### 元件

- [ ] T059 [P] [US4] 建立 components/scenarios/ScenarioCard.vue (情境卡片)
- [ ] T060 [P] [US4] 建立 components/scenarios/CultureNote.vue (文化說明)

### 頁面

- [ ] T061 [US4] 建立 pages/scenarios/index.vue (文化情境列表)
- [ ] T062 [US4] 建立 pages/scenarios/[id].vue (情境詳情頁)

### 整合

- [ ] T063 [US4] 在 Sentence 資料中關聯 scenarioId
- [ ] T064 [US4] 在 pages/lesson/[id].vue 加入相關情境連結

**Checkpoint**: User Story 4 完成 - 可獨立測試文化情境功能

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: 跨功能優化與完善

### 離線功能

- [ ] T065 建立 composables/useOffline.js (離線模式管理，包含「最後寫入優先」衝突處理與使用者通知)
- [ ] T066 配置 PWA 模組和 Service Worker

### 效能優化

- [ ] T067 [P] 實作 LocalStorage 資料快取策略
- [ ] T068 [P] 優化靜態資源載入 (圖片、音頻懶載入)

### 驗證

- [ ] T069 驗證離線模式下可學習 50 個預下載句子 (SC-006)
- [ ] T070 驗證衝突處理機制正確運作 (FR-008)

### 品質保證

- [ ] T071 [P] 程式碼 JSDoc 註解完善
- [ ] T072 [P] ESLint 錯誤修正
- [ ] T073 執行 quickstart.md 驗證清單

### 文件

- [ ] T074 [P] 更新 README.md 專案說明

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup → 無依賴，可立即開始
    │
    ▼
Phase 2: Foundational → 依賴 Phase 1，阻塞所有用戶故事
    │
    ├─────────────────────────────────────────┐
    │                                         │
    ▼                                         ▼
Phase 3: US1 (P1)                   Phase 4: US2 (P1)
句子學習 🎯 MVP                      50音課程 🎯 MVP
    │                                         │
    └─────────────┬───────────────────────────┘
                  │
    ┌─────────────┴───────────────────────────┐
    │                                         │
    ▼                                         ▼
Phase 5: US3 (P2)                   Phase 6: US4 (P2)
複習追蹤                              文化情境
    │                                         │
    └─────────────┬───────────────────────────┘
                  │
                  ▼
Phase 7: Polish → 依賴所有用戶故事完成
```

### User Story Dependencies

| 用戶故事 | 依賴 | 說明 |
|----------|------|------|
| US1 (P1) | Phase 2 | 可在 Foundational 完成後開始 |
| US2 (P1) | Phase 2 | 可與 US1 並行開發 |
| US3 (P2) | Phase 2, 建議 US1 | 複習需要已學習內容，但邏輯可獨立測試 |
| US4 (P2) | Phase 2, 建議 US1 | 情境關聯句子，但可獨立展示 |

### Parallel Opportunities

**Phase 2 內並行**:
```
T010, T011, T012 (工具函數)
T015, T016 (認證頁面)
T019, T020 (使用者頁面)
T021, T022, T023, T024, T025 (通用元件)
```

**US1 內並行**:
```
T028, T029, T030 (靜態資料)
T035, T036, T037, T038 (元件)
```

**US2 內並行**:
```
T043, T044, T045, T046 (元件)
```

**跨用戶故事並行** (多人團隊):
```
Developer A: US1 (T028-T040)
Developer B: US2 (T041-T050)
```

---

## Implementation Strategy

### MVP First (US1 + US2)

1. ✅ Complete Phase 1: Setup
2. ✅ Complete Phase 2: Foundational
3. ✅ Complete Phase 3: User Story 1 (句子學習)
4. ✅ Complete Phase 4: User Story 2 (50音課程)
5. **STOP and VALIDATE**: 測試核心學習流程
6. Deploy/Demo MVP

### Incremental Delivery

| 階段 | 交付內容 | 可驗證功能 |
|------|----------|------------|
| MVP | US1 + US2 | 句子學習、50音課程 |
| +US3 | 複習功能 | 複習推薦、學習統計 |
| +US4 | 文化情境 | 情境場景、文化說明 |
| +Polish | 離線/優化 | PWA、效能提升 |

---

## Task Summary

| Phase | 任務數 | 用戶故事 |
|-------|--------|----------|
| Phase 1: Setup | 7 | - |
| Phase 2: Foundational | 20 | - |
| Phase 3: US1 | 13 | 句子學習 |
| Phase 4: US2 | 10 | 50音課程 |
| Phase 5: US3 | 6 | 複習追蹤 |
| Phase 6: US4 | 8 | 文化情境 |
| Phase 7: Polish | 10 | - |
| **Total** | **74** | 4 Stories |

---

## Notes

- [P] = 可並行，不同檔案無依賴
- [US?] = 所屬用戶故事，確保可追蹤
- 每個用戶故事可獨立完成與測試
- 每完成一個任務或邏輯群組後 commit
- 任何 Checkpoint 都可停下來獨立驗證
- 避免：模糊任務、同檔案衝突、破壞獨立性的跨故事依賴
