/**
 * 常數定義
 * 應用程式通用常數
 * 
 * @module constants
 */

// ==================== 使用者等級 ====================
export const USER_LEVELS = {
  BEGINNER: 'beginner',        // 初級 - 完全不懂日文
  ELEMENTARY: 'elementary',    // 初等 - 會基本50音
  INTERMEDIATE: 'intermediate', // 中級 - 有基礎文法知識
  ADVANCED: 'advanced'         // 高級 - 流暢使用者
}

// ==================== 文法分類 ====================
export const GRAMMAR_CATEGORIES = {
  PARTICLE: 'particle',        // 助詞
  VERB: 'verb',                // 動詞
  ADJECTIVE: 'adjective',      // 形容詞
  NOUN: 'noun',                // 名詞
  ADVERB: 'adverb',           // 副詞
  CONJUNCTION: 'conjunction'   // 連接詞
}

// ==================== 學習狀態 ====================
export const LEARNING_STATUS = {
  NOT_STARTED: 'not_started',  // 未開始
  IN_PROGRESS: 'in_progress',  // 學習中
  COMPLETED: 'completed',      // 已完成
  MASTERED: 'mastered'         // 已掌握
}

// ==================== 複習狀態 ====================
export const REVIEW_STATUS = {
  NOT_REVIEWED: 'not_reviewed',    // 未複習
  REVIEWING: 'reviewing',          // 複習中
  REVIEWED: 'reviewed',            // 已複習
  MASTERED: 'mastered'             // 已掌握
}

// ==================== 儲存鍵名 ====================
export const STORAGE_KEYS = {
  AUTH_USER: 'auth_user',
  AUTH_TOKEN: 'auth_token',
  LESSONS_SENTENCES: 'lessons_sentences',
  LESSONS_PROGRESS: 'lessons_progress',
  KANA_DATA: 'kana_data',
  KANA_PROGRESS: 'kana_progress',
  REVIEW_QUEUE: 'review_queue',
  REVIEW_RECORDS: 'review_records',
  USER_PROFILE: 'user_profile',
  OFFLINE_MODE: 'offline_mode'
}

// ==================== 遺忘曲線參數 ====================
export const SPACED_REPETITION = {
  INTERVALS: [1, 3, 7, 14, 30],  // 複習間隔（天數）
  EASE_FACTOR_MIN: 1.3,           // 最小難度因子
  EASE_FACTOR_MAX: 2.5,           // 最大難度因子
  EASE_FACTOR_DEFAULT: 2.5        // 預設難度因子
}

// ==================== 50 音分類 ====================
export const KANA_TYPES = {
  HIRAGANA: 'hiragana',          // 平假名
  KATAKANA: 'katakana'           // 片假名
}

// ==================== 50 音行 ====================
export const KANA_ROWS = {
  VOWELS: 'vowels',              // 母音 (a, i, u, e, o)
  K_ROW: 'k',                    // か行
  S_ROW: 's',                    // さ行
  T_ROW: 't',                    // た行
  N_ROW: 'n',                    // な行
  H_ROW: 'h',                    // は行
  M_ROW: 'm',                    // ま行
  Y_ROW: 'y',                    // や行
  R_ROW: 'r',                    // ら行
  W_ROW: 'w'                     // わ行
}

// ==================== 頁面路由 ====================
export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  LESSONS: '/lesson',
  KANA: '/kana',
  KANA_PRACTICE: '/kana/practice',
  REVIEW: '/review',
  SCENARIOS: '/scenarios'
}

// ==================== API 超時時間 ====================
export const API_TIMEOUT = 30000  // 30 秒

// ==================== 應用程式配置 ====================
export const APP_CONFIG = {
  NAME: '日語沉浸式學習平台',
  VERSION: '1.0.0',
  LANG: 'zh-TW',
  MAX_ITEMS_PER_SESSION: 10,     // 每次課程最多項目數
  SESSION_TIMEOUT: 3600000        // 1 小時
}
