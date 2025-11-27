# 規格分析報告：日語沉浸式學習平台

**分支**: `001-immersive-learning`  
**分析日期**: 2025-11-27  
**分析版本**: analyze-01

---

## 發現摘要

| ID | 類別 | 嚴重度 | 位置 | 摘要 | 建議 |
|----|------|--------|------|------|------|
| I1 | 不一致 | HIGH | plan.md | 技術背景標示「SPA mode」但摘要和約束條件標示「SSR」 | 統一為 SSR 模式，移除「SPA mode」描述 |
| I2 | 不一致 | MEDIUM | plan.md | Constitution Check 第 IV 項標示「SPA 模式」但專案已改為 SSR | 更新為「SSR 模式 + PWA 離線支援滿足效能目標」 |
| A1 | 歧義 | MEDIUM | spec.md | FR-005「支援跨設備同步」但 plan.md 目前僅用 LocalStorage | 明確標示 MVP 階段僅支援單設備，Phase 2 再實作同步 |
| A2 | 歧義 | MEDIUM | spec.md | SC-003「同步時間不超過5秒」但無後端 API | 移至未來功能或降低為 LocalStorage 本地同步 |
| A3 | 歧義 | LOW | spec.md | 「快」「穩定」等詞彙無明確定義 | 已有 SC-007 定義 <3 秒，可接受 |
| U1 | 規格不足 | HIGH | tasks.md | 缺少 SSR hydration 一致性處理任務 | 新增任務處理 LocalStorage 在 SSR 環境的存取 |
| U2 | 規格不足 | MEDIUM | spec.md | 邊界情況「瀏覽器不支援音頻」未對應到任務 | 在 T025 AudioPlayer 加入降級處理說明 |
| U3 | 規格不足 | MEDIUM | spec.md | 邊界情況「多設備登入進度同步」無對應任務 | 標示為 Phase 2 功能，MVP 不處理 |
| U4 | 規格不足 | LOW | spec.md | 邊界情況「50音答錯時額外協助」未明確定義 | 在 US2 驗收情景加入「連續答錯3次顯示提示」 |
| C1 | 覆蓋缺口 | HIGH | tasks.md | FR-008 離線同步衝突處理邏輯無對應任務 | 在 T065 useOffline.js 明確加入衝突處理 |
| C2 | 覆蓋缺口 | MEDIUM | tasks.md | SC-006「離線學習50個句子」無驗證任務 | 在 Phase 7 加入離線功能驗證任務 |
| C3 | 覆蓋缺口 | MEDIUM | tasks.md | Constitution II 要求 80% 覆蓋率但任務清單無測試任務 | 若需測試，應在各 Phase 加入測試任務 |
| D1 | 重複 | LOW | plan.md | useStorage.js 和 useApi.js 功能描述有重疊 | 釐清：useStorage 為低層儲存，useApi 為業務介面 |
| T1 | 術語漂移 | LOW | 跨檔案 | spec.md 用「對話句子」，plan.md 用「Lessons」，tasks.md 混用 | 統一使用「對話句子/Sentence」 |

---

## 覆蓋摘要表

| 需求 ID | 需求描述 | 有任務? | 任務 ID | 備註 |
|---------|----------|---------|---------|------|
| FR-001 | 50音表完整功能 | ✅ | T041-T048 | 覆蓋良好 |
| FR-002 | 對話句子顯示 | ✅ | T028, T035, T039-T040 | 覆蓋良好 |
| FR-003 | 點擊詞彙查文法 | ✅ | T036, T037 | 覆蓋良好 |
| FR-004 | 單字卡展示 | ✅ | T029, T038 | 覆蓋良好 |
| FR-005 | 進度記錄與跨設備同步 | ⚠️ | T026-T027 | 本地進度有，跨設備同步無 |
| FR-006 | 程度偵測與推薦 | ✅ | T016, T049 | 覆蓋良好 |
| FR-007 | 複習功能/遺忘曲線 | ✅ | T051-T054 | 覆蓋良好 |
| FR-008 | 離線模式與衝突處理 | ⚠️ | T065-T066 | 離線有，衝突處理不明確 |
| FR-009 | zh-TW 介面 | ✅ | T002, 全域 | 覆蓋良好 |
| FR-010 | 文化情境背景 | ✅ | T057-T064 | 覆蓋良好 |

---

## Constitution 對齊問題

### ⚠️ Principle II: Testing Standards

**問題**: Constitution 要求「新代碼必須達 80% 覆蓋率」，但 tasks.md 明確標示「未明確要求，本任務清單不包含測試任務」。

**嚴重度**: HIGH (Constitution MUST 違規)

**建議**: 
1. 若遵循 Constitution，應在各 Phase 加入對應測試任務
2. 若豁免測試，需在 plan.md 明確記錄豁免原因與替代方案

### ✅ Principle V: Localization

所有規格文件均以繁體中文撰寫，符合要求。

---

## 未對應任務

以下任務在 tasks.md 中存在，但無法直接對應到 spec.md 的需求或用戶故事：

| 任務 ID | 描述 | 說明 |
|---------|------|------|
| T021 | AppHeader.vue | 基礎架構，合理 |
| T022 | AppFooter.vue | 基礎架構，合理 |
| T034 | stores/lessons.js | 支援 US1，隱含關聯 |

> 這些任務屬於基礎架構，雖無直接對應需求，但為實作所必需，可接受。

---

## 指標

| 指標 | 數值 |
|------|------|
| 總功能需求數 | 10 |
| 總任務數 | 72 |
| 需求覆蓋率 | 80% (8/10 完整覆蓋) |
| 部分覆蓋需求 | 2 (FR-005, FR-008) |
| 歧義數 | 3 |
| 重複數 | 1 |
| 嚴重問題數 | 3 (I1, U1, C1) |
| 用戶故事數 | 4 |
| 成功標準數 | 7 |

---

## 下一步行動

### 立即處理 (CRITICAL/HIGH)

1. **I1 - 修正 plan.md 不一致**
   - 將「主要依賴」從 `Nuxt 3.x (SPA mode)` 改為 `Nuxt 3.x (SSR mode)`
   - 執行：手動編輯 plan.md

2. **U1 - 新增 SSR hydration 任務**
   - 在 Phase 2 新增任務處理 `useStorage.js` 和 `useApi.js` 的 SSR 安全存取
   - 建議新增：`T008a 在 useStorage.js 加入 process.client 檢查避免 SSR 錯誤`

3. **C1 - 明確離線衝突處理**
   - 更新 T065 描述為：「建立 composables/useOffline.js (離線模式管理，包含最後寫入優先衝突處理與使用者通知)」

### 建議處理 (MEDIUM)

4. **I2 - 更新 Constitution Check 描述**
   - 第 IV 項更新為：「SSR 模式 + PWA 離線支援滿足效能目標」

5. **A1/A2 - 釐清跨設備同步範圍**
   - 在 spec.md 或 plan.md 明確標示：「MVP 階段僅支援單設備 LocalStorage，跨設備同步為 Phase 2 功能」

6. **C2 - 新增離線驗證任務**
   - 在 Phase 7 新增：「T071a 驗證離線模式下可學習 50 個預下載句子」

7. **C3 - 決定測試策略**
   - 選項 A：在各 Phase 加入測試任務以符合 Constitution
   - 選項 B：在 plan.md 記錄測試豁免，說明將在實作後補測試

### 可延後處理 (LOW)

8. **T1 - 統一術語**
   - 全域搜尋替換「Lessons」為「Sentence」或保持英文 Lessons 但加註中文

9. **D1 - 釐清儲存層職責**
   - 在 plan.md 結構決策補充：「useStorage = 低層儲存抽象，useApi = 業務邏輯介面」

---

## 修復建議

您是否希望我建議具體的修復編輯來解決前 3 個 HIGH 等級問題？

（此報告為唯讀分析，未修改任何檔案）
