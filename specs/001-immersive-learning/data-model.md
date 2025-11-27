# 資料模型：日語沉浸式學習平台

**功能分支**: `001-immersive-learning`  
**建立日期**: 2025-11-27

## 概述

本文件定義日語沉浸式學習平台的資料模型，包含所有實體、欄位、關聯和驗證規則。

---

## 實體關係圖

```
┌─────────────────┐       ┌─────────────────┐
│      User       │───────│   UserProgress  │
└────────┬────────┘       └────────┬────────┘
         │                         │
         │ 1:N                     │ 1:N
         ▼                         ▼
┌─────────────────┐       ┌─────────────────┐
│   UserSettings  │       │ ProgressItem    │
└─────────────────┘       └────────┬────────┘
                                   │
         ┌─────────────────────────┼─────────────────────────┐
         │                         │                         │
         ▼                         ▼                         ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│    Sentence     │       │   Vocabulary    │       │    Grammar      │
└────────┬────────┘       └────────┬────────┘       └────────┬────────┘
         │                         │                         │
         │ N:M                     │ N:M                     │ N:M
         ▼                         ▼                         ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│    Scenario     │       │   GrammarTag    │       │    Sentence     │
└─────────────────┘       └─────────────────┘       └─────────────────┘

┌─────────────────┐
│      Kana       │ (獨立實體)
└─────────────────┘
```

---

## 實體定義

### 1. User (使用者)

代表系統中的學習者帳戶。

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| id | string | ✓ | 唯一識別碼 (UUID) |
| email | string | ✓ | 電子郵件 (唯一) |
| passwordHash | string | ✓ | 密碼雜湊值 |
| displayName | string | ✓ | 顯示名稱 |
| proficiencyLevel | enum | ✓ | 日文程度：'beginner' | 'intermediate' | 'advanced' |
| createdAt | datetime | ✓ | 建立時間 |
| updatedAt | datetime | ✓ | 更新時間 |

**驗證規則**:
- `email`: 有效電子郵件格式
- `displayName`: 1-50 字元
- `proficiencyLevel`: 必須為有效列舉值

**JSON 結構**:
```javascript
{
  "id": "usr_abc123",
  "email": "user@example.com",
  "passwordHash": "$2b$10$...",
  "displayName": "學習者",
  "proficiencyLevel": "beginner",
  "createdAt": "2025-11-27T10:00:00Z",
  "updatedAt": "2025-11-27T10:00:00Z"
}
```

---

### 2. UserSettings (使用者設定)

使用者的個人化設定。

| 欄位 | 型別 | 必填 | 預設值 | 說明 |
|------|------|------|--------|------|
| userId | string | ✓ | - | 關聯使用者 ID |
| showRomaji | boolean | - | true | 是否顯示羅馬音 |
| autoPlayAudio | boolean | - | false | 自動播放音頻 |
| dailyGoal | number | - | 10 | 每日學習目標 (句子數) |
| notificationsEnabled | boolean | - | true | 啟用通知 |
| theme | enum | - | 'light' | 主題：'light' | 'dark' | 'system' |

**JSON 結構**:
```javascript
{
  "userId": "usr_abc123",
  "showRomaji": true,
  "autoPlayAudio": false,
  "dailyGoal": 10,
  "notificationsEnabled": true,
  "theme": "light"
}
```

---

### 3. UserProgress (使用者進度)

追蹤使用者的整體學習進度。

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| userId | string | ✓ | 關聯使用者 ID |
| kanaProgress | object | ✓ | 50音學習進度 |
| totalSentencesLearned | number | ✓ | 已學句子總數 |
| totalVocabLearned | number | ✓ | 已學單字總數 |
| totalGrammarLearned | number | ✓ | 已學文法總數 |
| currentStreak | number | ✓ | 連續學習天數 |
| lastStudyDate | date | - | 最後學習日期 |
| updatedAt | datetime | ✓ | 更新時間 |

**kanaProgress 子結構**:
```javascript
{
  "completed": false,        // 是否完成50音課程
  "hiraganaScore": 0,        // 平假名測驗分數 (0-100)
  "katakanaScore": 0,        // 片假名測驗分數 (0-100)
  "attempts": 0,             // 測驗嘗試次數
  "passedAt": null           // 通過時間
}
```

**JSON 結構**:
```javascript
{
  "userId": "usr_abc123",
  "kanaProgress": {
    "completed": true,
    "hiraganaScore": 85,
    "katakanaScore": 80,
    "attempts": 2,
    "passedAt": "2025-11-27T11:00:00Z"
  },
  "totalSentencesLearned": 15,
  "totalVocabLearned": 45,
  "totalGrammarLearned": 8,
  "currentStreak": 3,
  "lastStudyDate": "2025-11-27",
  "updatedAt": "2025-11-27T12:00:00Z"
}
```

---

### 4. ProgressItem (進度項目)

記錄使用者對特定學習單位的掌握情況。

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| id | string | ✓ | 唯一識別碼 |
| userId | string | ✓ | 關聯使用者 ID |
| itemType | enum | ✓ | 類型：'sentence' | 'vocabulary' | 'grammar' |
| itemId | string | ✓ | 學習項目 ID |
| status | enum | ✓ | 狀態：'new' | 'learning' | 'reviewing' | 'mastered' |
| masteryLevel | number | ✓ | 掌握度 (0.0 - 1.0) |
| reviewCount | number | ✓ | 複習次數 |
| correctCount | number | ✓ | 答對次數 |
| lastStudiedAt | datetime | ✓ | 最後學習時間 |
| nextReviewAt | datetime | - | 下次複習時間 (遺忘曲線) |

**狀態轉換**:
```
new → learning (首次學習)
learning → reviewing (masteryLevel >= 0.6)
reviewing → mastered (masteryLevel >= 0.9 且 reviewCount >= 3)
mastered → reviewing (長時間未複習)
```

**JSON 結構**:
```javascript
{
  "id": "prog_xyz789",
  "userId": "usr_abc123",
  "itemType": "sentence",
  "itemId": "sent_001",
  "status": "reviewing",
  "masteryLevel": 0.75,
  "reviewCount": 2,
  "correctCount": 4,
  "lastStudiedAt": "2025-11-27T10:30:00Z",
  "nextReviewAt": "2025-11-28T10:30:00Z"
}
```

---

### 5. Sentence (對話句子)

日文學習的核心單位。

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| id | string | ✓ | 唯一識別碼 |
| japanese | string | ✓ | 日文原文 |
| reading | string | ✓ | 假名讀音 |
| romaji | string | ✓ | 羅馬音 |
| translation | string | ✓ | 中文翻譯 |
| audioUrl | string | - | 音頻檔案路徑 |
| imageUrl | string | - | 情境圖片路徑 |
| difficulty | enum | ✓ | 難度：'N5' | 'N4' | 'N3' | 'N2' | 'N1' |
| scenarioId | string | - | 關聯情境 ID |
| vocabularyIds | array | ✓ | 關聯單字 ID 列表 |
| grammarIds | array | ✓ | 關聯文法 ID 列表 |
| order | number | ✓ | 課程順序 |

**JSON 結構**:
```javascript
{
  "id": "sent_001",
  "japanese": "おはようございます。",
  "reading": "おはようございます。",
  "romaji": "Ohayou gozaimasu.",
  "translation": "早安。（敬語）",
  "audioUrl": "/audio/sentences/sent_001.mp3",
  "imageUrl": "/images/scenarios/greeting_morning.jpg",
  "difficulty": "N5",
  "scenarioId": "scen_greeting",
  "vocabularyIds": ["vocab_001", "vocab_002"],
  "grammarIds": ["gram_001"],
  "order": 1
}
```

---

### 6. Vocabulary (單字)

日文詞彙。

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| id | string | ✓ | 唯一識別碼 |
| word | string | ✓ | 日文字形 |
| reading | string | ✓ | 假名讀音 |
| romaji | string | ✓ | 羅馬音 |
| meaning | string | ✓ | 中文意思 |
| partOfSpeech | enum | ✓ | 詞性 |
| audioUrl | string | - | 發音音頻路徑 |
| examples | array | - | 例句列表 |
| grammarTags | array | - | 文法標籤 |
| difficulty | enum | ✓ | 難度等級 |
| jlptLevel | enum | - | JLPT 等級 |

**詞性列舉**:
- `noun`: 名詞
- `verb-ichidan`: 一段動詞
- `verb-godan`: 五段動詞
- `verb-irregular`: 不規則動詞
- `adjective-i`: い形容詞
- `adjective-na`: な形容詞
- `adverb`: 副詞
- `particle`: 助詞
- `expression`: 表達/慣用語

**JSON 結構**:
```javascript
{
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
  "grammarTags": ["greeting", "casual"],
  "difficulty": "N5",
  "jlptLevel": "N5"
}
```

---

### 7. Grammar (文法)

文法規則和模式。

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| id | string | ✓ | 唯一識別碼 |
| name | string | ✓ | 文法名稱 |
| pattern | string | ✓ | 文法模式 |
| explanation | string | ✓ | 詳細說明 |
| examples | array | ✓ | 例句列表 |
| relatedGrammar | array | - | 相關文法 ID |
| difficulty | enum | ✓ | 難度等級 |
| jlptLevel | enum | - | JLPT 等級 |
| tags | array | - | 標籤 (用於分類) |

**JSON 結構**:
```javascript
{
  "id": "gram_001",
  "name": "敬語表達 - ございます",
  "pattern": "[名詞/形容詞] + ございます",
  "explanation": "「ございます」是「あります」的敬語形式，用於正式場合或對長輩、客人說話時使用。",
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
  "relatedGrammar": ["gram_002"],
  "difficulty": "N5",
  "jlptLevel": "N5",
  "tags": ["keigo", "politeness", "beginner"]
}
```

---

### 8. Kana (假名)

50音字母資料。

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| id | string | ✓ | 唯一識別碼 |
| type | enum | ✓ | 類型：'hiragana' | 'katakana' |
| character | string | ✓ | 假名字元 |
| romaji | string | ✓ | 羅馬音 |
| row | string | ✓ | 行 (あ, か, さ, た, な, は, ま, や, ら, わ) |
| column | string | ✓ | 段 (a, i, u, e, o) |
| audioUrl | string | - | 發音音頻路徑 |
| strokeOrderUrl | string | - | 筆順動畫路徑 |
| order | number | ✓ | 學習順序 |
| mnemonics | string | - | 記憶技巧 |

**JSON 結構**:
```javascript
{
  "id": "kana_h_a",
  "type": "hiragana",
  "character": "あ",
  "romaji": "a",
  "row": "あ",
  "column": "a",
  "audioUrl": "/audio/kana/hiragana_a.mp3",
  "strokeOrderUrl": "/animations/kana/hiragana_a.gif",
  "order": 1,
  "mnemonics": "像一個人在打招呼說「啊」"
}
```

---

### 9. Scenario (文化情境)

帶有文化背景的對話場景。

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| id | string | ✓ | 唯一識別碼 |
| name | string | ✓ | 情境名稱 |
| description | string | ✓ | 場景描述 |
| culturalNotes | string | ✓ | 文化背景說明 |
| imageUrl | string | - | 場景圖片 |
| sentenceIds | array | ✓ | 關聯對話句子 ID |
| etiquetteRules | array | - | 禮儀規則列表 |
| difficulty | enum | ✓ | 難度等級 |
| order | number | ✓ | 顯示順序 |

**JSON 結構**:
```javascript
{
  "id": "scen_restaurant",
  "name": "餐廳用餐",
  "description": "在日本餐廳點餐和用餐的對話場景",
  "culturalNotes": "在日本餐廳，進門時通常會聽到「いらっしゃいませ」（歡迎光臨）。用餐前要說「いただきます」，用餐後要說「ごちそうさまでした」表示感謝。",
  "imageUrl": "/images/scenarios/restaurant.jpg",
  "sentenceIds": ["sent_010", "sent_011", "sent_012"],
  "etiquetteRules": [
    "進門時等待服務員帶位",
    "用餐前雙手合十說「いただきます」",
    "不要把筷子插在飯上"
  ],
  "difficulty": "N5",
  "order": 2
}
```

---

## LocalStorage 鍵值對照

| 鍵 | 實體 | 說明 |
|----|------|------|
| `jp_learn_user` | User | 當前登入使用者 |
| `jp_learn_auth` | - | 認證 token |
| `jp_learn_settings` | UserSettings | 使用者設定 |
| `jp_learn_progress` | UserProgress | 整體進度 |
| `jp_learn_progress_items` | ProgressItem[] | 進度項目陣列 |
| `jp_learn_offline_queue` | - | 離線操作佇列 |

---

## 資料驗證函數

```javascript
// utils/validators.js

/**
 * 驗證電子郵件格式
 * @param {string} email 
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return pattern.test(email)
}

/**
 * 驗證程度等級
 * @param {string} level 
 * @returns {boolean}
 */
export const isValidProficiencyLevel = (level) => {
  return ['beginner', 'intermediate', 'advanced'].includes(level)
}

/**
 * 驗證難度等級
 * @param {string} difficulty 
 * @returns {boolean}
 */
export const isValidDifficulty = (difficulty) => {
  return ['N5', 'N4', 'N3', 'N2', 'N1'].includes(difficulty)
}

/**
 * 驗證掌握度
 * @param {number} level 
 * @returns {boolean}
 */
export const isValidMasteryLevel = (level) => {
  return typeof level === 'number' && level >= 0 && level <= 1
}
```

---

## 下一步

Phase 1 繼續：產生 `contracts/` API 介面定義
