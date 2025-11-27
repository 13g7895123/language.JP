# API 介面契約：日語沉浸式學習平台

**功能分支**: `001-immersive-learning`  
**建立日期**: 2025-11-27  
**狀態**: 預留介面 (目前使用 LocalStorage 實作)

## 概述

本文件定義未來後端 API 的介面契約。目前所有端點由 `useApi.js` composable 以 LocalStorage 模擬實作。

---

## 基礎資訊

- **基礎 URL**: `/api/v1` (未來)
- **認證方式**: Bearer Token (JWT)
- **內容類型**: `application/json`
- **語言**: 所有錯誤訊息使用繁體中文 (zh-TW)

---

## 認證 API

### POST /auth/register

註冊新使用者帳戶。

**請求**:
```javascript
{
  "email": "user@example.com",
  "password": "securePassword123",
  "displayName": "學習者",
  "proficiencyLevel": "beginner"  // beginner | intermediate | advanced
}
```

**回應 (201 Created)**:
```javascript
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_abc123",
      "email": "user@example.com",
      "displayName": "學習者",
      "proficiencyLevel": "beginner",
      "createdAt": "2025-11-27T10:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**錯誤回應**:
| 狀態碼 | 錯誤代碼 | 訊息 |
|--------|----------|------|
| 400 | INVALID_EMAIL | 電子郵件格式無效 |
| 400 | WEAK_PASSWORD | 密碼強度不足，需至少8個字元 |
| 409 | EMAIL_EXISTS | 此電子郵件已被註冊 |

---

### POST /auth/login

使用者登入。

**請求**:
```javascript
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_abc123",
      "email": "user@example.com",
      "displayName": "學習者",
      "proficiencyLevel": "beginner"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**錯誤回應**:
| 狀態碼 | 錯誤代碼 | 訊息 |
|--------|----------|------|
| 401 | INVALID_CREDENTIALS | 電子郵件或密碼錯誤 |

---

### POST /auth/logout

使用者登出。

**請求標頭**:
```
Authorization: Bearer <token>
```

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "message": "已成功登出"
}
```

---

## 使用者 API

### GET /users/me

取得當前使用者資訊。

**請求標頭**:
```
Authorization: Bearer <token>
```

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "id": "usr_abc123",
    "email": "user@example.com",
    "displayName": "學習者",
    "proficiencyLevel": "beginner",
    "createdAt": "2025-11-27T10:00:00Z",
    "updatedAt": "2025-11-27T10:00:00Z"
  }
}
```

---

### PUT /users/me

更新當前使用者資訊。

**請求**:
```javascript
{
  "displayName": "日語學習者",
  "proficiencyLevel": "intermediate"
}
```

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "id": "usr_abc123",
    "displayName": "日語學習者",
    "proficiencyLevel": "intermediate",
    "updatedAt": "2025-11-27T11:00:00Z"
  }
}
```

---

### GET /users/me/settings

取得使用者設定。

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "showRomaji": true,
    "autoPlayAudio": false,
    "dailyGoal": 10,
    "notificationsEnabled": true,
    "theme": "light"
  }
}
```

---

### PUT /users/me/settings

更新使用者設定。

**請求**:
```javascript
{
  "showRomaji": false,
  "dailyGoal": 15
}
```

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "showRomaji": false,
    "autoPlayAudio": false,
    "dailyGoal": 15,
    "notificationsEnabled": true,
    "theme": "light"
  }
}
```

---

## 學習進度 API

### GET /progress

取得使用者整體學習進度。

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "kanaProgress": {
      "completed": true,
      "hiraganaScore": 85,
      "katakanaScore": 80,
      "passedAt": "2025-11-27T11:00:00Z"
    },
    "totalSentencesLearned": 15,
    "totalVocabLearned": 45,
    "totalGrammarLearned": 8,
    "currentStreak": 3,
    "lastStudyDate": "2025-11-27"
  }
}
```

---

### GET /progress/items

取得所有學習項目的進度。

**查詢參數**:
| 參數 | 類型 | 說明 |
|------|------|------|
| type | string | 篩選類型：sentence, vocabulary, grammar |
| status | string | 篩選狀態：new, learning, reviewing, mastered |
| limit | number | 每頁數量 (預設 20) |
| offset | number | 偏移量 (預設 0) |

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "prog_xyz789",
        "itemType": "sentence",
        "itemId": "sent_001",
        "status": "reviewing",
        "masteryLevel": 0.75,
        "reviewCount": 2,
        "lastStudiedAt": "2025-11-27T10:30:00Z",
        "nextReviewAt": "2025-11-28T10:30:00Z"
      }
    ],
    "total": 45,
    "limit": 20,
    "offset": 0
  }
}
```

---

### POST /progress/items

記錄學習進度。

**請求**:
```javascript
{
  "itemType": "sentence",
  "itemId": "sent_001",
  "correct": true,
  "timeSpent": 30  // 秒
}
```

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "id": "prog_xyz789",
    "itemType": "sentence",
    "itemId": "sent_001",
    "status": "reviewing",
    "masteryLevel": 0.8,
    "reviewCount": 3,
    "nextReviewAt": "2025-11-29T10:30:00Z"
  }
}
```

---

### GET /progress/review

取得待複習的項目列表。

**查詢參數**:
| 參數 | 類型 | 說明 |
|------|------|------|
| limit | number | 數量限制 (預設 10) |

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "items": [
      {
        "itemType": "sentence",
        "itemId": "sent_001",
        "masteryLevel": 0.6,
        "dueAt": "2025-11-27T10:00:00Z"
      }
    ],
    "totalDue": 5
  }
}
```

---

## 課程內容 API

### GET /sentences

取得對話句子列表。

**查詢參數**:
| 參數 | 類型 | 說明 |
|------|------|------|
| difficulty | string | 篩選難度：N5, N4, N3, N2, N1 |
| scenarioId | string | 篩選情境 |
| limit | number | 每頁數量 |
| offset | number | 偏移量 |

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "sentences": [
      {
        "id": "sent_001",
        "japanese": "おはようございます。",
        "reading": "おはようございます。",
        "romaji": "Ohayou gozaimasu.",
        "translation": "早安。（敬語）",
        "audioUrl": "/audio/sentences/sent_001.mp3",
        "imageUrl": "/images/scenarios/greeting_morning.jpg",
        "difficulty": "N5"
      }
    ],
    "total": 100
  }
}
```

---

### GET /sentences/:id

取得單一對話句子詳情。

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "id": "sent_001",
    "japanese": "おはようございます。",
    "reading": "おはようございます。",
    "romaji": "Ohayou gozaimasu.",
    "translation": "早安。（敬語）",
    "audioUrl": "/audio/sentences/sent_001.mp3",
    "imageUrl": "/images/scenarios/greeting_morning.jpg",
    "difficulty": "N5",
    "vocabulary": [
      {
        "id": "vocab_001",
        "word": "おはよう",
        "meaning": "早安"
      }
    ],
    "grammar": [
      {
        "id": "gram_001",
        "name": "敬語表達 - ございます",
        "pattern": "[名詞/形容詞] + ございます"
      }
    ]
  }
}
```

---

### GET /vocabulary/:id

取得單字詳情。

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "id": "vocab_001",
    "word": "おはよう",
    "reading": "おはよう",
    "romaji": "ohayou",
    "meaning": "早安（非敬語）",
    "partOfSpeech": "expression",
    "audioUrl": "/audio/vocab/vocab_001.mp3",
    "examples": [
      {
        "japanese": "おはよう、元気？",
        "translation": "早安，你好嗎？"
      }
    ],
    "difficulty": "N5"
  }
}
```

---

### GET /grammar/:id

取得文法詳情。

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "id": "gram_001",
    "name": "敬語表達 - ございます",
    "pattern": "[名詞/形容詞] + ございます",
    "explanation": "「ございます」是「あります」的敬語形式...",
    "examples": [
      {
        "japanese": "おはようございます。",
        "translation": "早安。（敬語）",
        "breakdown": [
          { "part": "おはよう", "meaning": "早安" },
          { "part": "ございます", "meaning": "敬語結尾" }
        ]
      }
    ],
    "difficulty": "N5"
  }
}
```

---

## 50音 API

### GET /kana

取得50音列表。

**查詢參數**:
| 參數 | 類型 | 說明 |
|------|------|------|
| type | string | 篩選類型：hiragana, katakana |

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "hiragana": [
      {
        "id": "kana_h_a",
        "character": "あ",
        "romaji": "a",
        "row": "あ",
        "column": "a",
        "order": 1
      }
    ],
    "katakana": [
      {
        "id": "kana_k_a",
        "character": "ア",
        "romaji": "a",
        "row": "ア",
        "column": "a",
        "order": 1
      }
    ]
  }
}
```

---

### POST /kana/quiz/submit

提交50音測驗結果。

**請求**:
```javascript
{
  "type": "hiragana",  // hiragana | katakana
  "answers": [
    { "kanaId": "kana_h_a", "answer": "a", "correct": true },
    { "kanaId": "kana_h_i", "answer": "e", "correct": false }
  ],
  "timeSpent": 120  // 秒
}
```

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "score": 80,
    "passed": true,  // >= 80% 為通過
    "correctCount": 8,
    "totalCount": 10,
    "kanaProgress": {
      "completed": true,
      "hiraganaScore": 80,
      "passedAt": "2025-11-27T11:00:00Z"
    }
  }
}
```

---

## 情境 API

### GET /scenarios

取得文化情境列表。

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "scenarios": [
      {
        "id": "scen_greeting",
        "name": "日常問候",
        "description": "日常打招呼和問候的對話場景",
        "imageUrl": "/images/scenarios/greeting.jpg",
        "difficulty": "N5",
        "sentenceCount": 10
      }
    ]
  }
}
```

---

### GET /scenarios/:id

取得單一情境詳情。

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "id": "scen_restaurant",
    "name": "餐廳用餐",
    "description": "在日本餐廳點餐和用餐的對話場景",
    "culturalNotes": "在日本餐廳...",
    "imageUrl": "/images/scenarios/restaurant.jpg",
    "etiquetteRules": [
      "進門時等待服務員帶位",
      "用餐前雙手合十說「いただきます」"
    ],
    "sentences": [
      {
        "id": "sent_010",
        "japanese": "すみません、メニューをください。",
        "translation": "不好意思，請給我菜單。"
      }
    ]
  }
}
```

---

## 離線同步 API

### POST /sync

同步離線資料。

**請求**:
```javascript
{
  "lastSyncAt": "2025-11-27T10:00:00Z",
  "operations": [
    {
      "type": "progress_update",
      "timestamp": "2025-11-27T10:30:00Z",
      "data": {
        "itemType": "sentence",
        "itemId": "sent_001",
        "correct": true
      }
    }
  ]
}
```

**回應 (200 OK)**:
```javascript
{
  "success": true,
  "data": {
    "syncedAt": "2025-11-27T11:00:00Z",
    "conflicts": [],  // 衝突項目列表
    "applied": 1,     // 成功套用的操作數
    "serverUpdates": {
      "progress": { /* 最新進度 */ }
    }
  }
}
```

---

## 錯誤回應格式

所有錯誤回應遵循統一格式：

```javascript
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "使用者友善的錯誤訊息（繁體中文）",
    "details": { /* 選填：額外錯誤資訊 */ }
  }
}
```

### 通用錯誤代碼

| 狀態碼 | 錯誤代碼 | 訊息 |
|--------|----------|------|
| 400 | BAD_REQUEST | 請求格式錯誤 |
| 401 | UNAUTHORIZED | 請先登入 |
| 403 | FORBIDDEN | 權限不足 |
| 404 | NOT_FOUND | 找不到資源 |
| 429 | RATE_LIMITED | 請求過於頻繁，請稍後再試 |
| 500 | INTERNAL_ERROR | 系統錯誤，請稍後再試 |

---

## useApi Composable 實作指南

```javascript
// composables/useApi.js

/**
 * API 介面 Composable
 * 目前實作：LocalStorage 模擬
 * 未來切換：修改 useRealApi 為 true 並設定 apiBase
 */
export const useApi = () => {
  const config = useRuntimeConfig()
  const useRealApi = ref(false)  // 切換開關
  
  // 認證 API
  const auth = {
    register: (data) => request('/auth/register', { method: 'POST', body: data }),
    login: (data) => request('/auth/login', { method: 'POST', body: data }),
    logout: () => request('/auth/logout', { method: 'POST' })
  }
  
  // 使用者 API
  const users = {
    getMe: () => request('/users/me'),
    updateMe: (data) => request('/users/me', { method: 'PUT', body: data }),
    getSettings: () => request('/users/me/settings'),
    updateSettings: (data) => request('/users/me/settings', { method: 'PUT', body: data })
  }
  
  // 進度 API
  const progress = {
    get: () => request('/progress'),
    getItems: (params) => request('/progress/items', { params }),
    recordItem: (data) => request('/progress/items', { method: 'POST', body: data }),
    getReviewItems: (limit) => request('/progress/review', { params: { limit } })
  }
  
  // 課程 API
  const lessons = {
    getSentences: (params) => request('/sentences', { params }),
    getSentence: (id) => request(`/sentences/${id}`),
    getVocab: (id) => request(`/vocabulary/${id}`),
    getGrammar: (id) => request(`/grammar/${id}`)
  }
  
  // 50音 API
  const kana = {
    getAll: (type) => request('/kana', { params: { type } }),
    submitQuiz: (data) => request('/kana/quiz/submit', { method: 'POST', body: data })
  }
  
  // 情境 API
  const scenarios = {
    getAll: () => request('/scenarios'),
    get: (id) => request(`/scenarios/${id}`)
  }
  
  // 同步 API
  const sync = {
    push: (data) => request('/sync', { method: 'POST', body: data })
  }
  
  return {
    auth,
    users,
    progress,
    lessons,
    kana,
    scenarios,
    sync,
    useRealApi
  }
}
```
