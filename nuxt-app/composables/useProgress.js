/**
 * 學習進度管理 Composable
 * 追蹤使用者的學習進度
 * 
 * @module useProgress
 */

import { ref, computed } from 'vue'
import { useStorage } from './useStorage'
import { SPACED_REPETITION } from '../utils/constants'

const lessonsProgress = ref({})
const kanaProgress = ref(null)
const reviewRecords = ref({})

/**
 * 學習進度管理 Composable
 * @returns {Object} 進度操作介面
 */
export const useProgress = () => {
  const storage = useStorage()

  /**
   * 初始化進度資料
   */
  const initializeProgress = () => {
    lessonsProgress.value = storage.getItem('lessons_progress', {})
    kanaProgress.value = storage.getItem('kana_progress', null)
    reviewRecords.value = storage.getItem('review_records', {})
  }

  /**
   * 更新對話句子進度
   * @param {string} sentenceId - 句子 ID
   * @param {Object} progress - 進度資料 {status, score, completedAt}
   */
  const updateSentenceProgress = (sentenceId, progress) => {
    lessonsProgress.value[sentenceId] = {
      ...lessonsProgress.value[sentenceId],
      ...progress,
      updatedAt: new Date().toISOString()
    }
    storage.setItem('lessons_progress', lessonsProgress.value)
  }

  /**
   * 取得對話句子進度
   * @param {string} sentenceId - 句子 ID
   */
  const getSentenceProgress = (sentenceId) => {
    return lessonsProgress.value[sentenceId] || null
  }

  /**
   * 計算總體課程進度百分比
   */
  const calculateLessonsProgress = computed(() => {
    const total = Object.keys(lessonsProgress.value).length
    if (total === 0) return 0
    const completed = Object.values(lessonsProgress.value).filter(p => p.status === 'completed').length
    return Math.round((completed / total) * 100)
  })

  /**
   * 更新 50 音進度
   * @param {Object} progress - 進度資料
   */
  const updateKanaProgress = (progress) => {
    kanaProgress.value = {
      ...kanaProgress.value,
      ...progress,
      updatedAt: new Date().toISOString()
    }
    storage.setItem('kana_progress', kanaProgress.value)
  }

  /**
   * 取得 50 音進度
   */
  const getKanaProgress = () => {
    return kanaProgress.value
  }

  /**
   * 添加複習記錄
   * @param {string} itemId - 項目 ID
   * @param {Object} record - 記錄資料 {difficulty, quality, interval}
   */
  const addReviewRecord = (itemId, record) => {
    const existing = reviewRecords.value[itemId] || {
      interval: 0,
      easeFactor: SPACED_REPETITION.EASE_FACTOR_DEFAULT,
      nextReview: new Date().toISOString(),
      reviewCount: 0
    }

    // 根據複習質量計算下次複習時間（遺忘曲線演算法簡化版）
    let interval = existing.interval || 1
    const quality = record.quality || 3 // 0-5, 3 = 滿意

    if (quality < 3) {
      interval = 1
    } else {
      interval = existing.interval * existing.easeFactor
    }

    // 調整難度因子
    let easeFactor = existing.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    easeFactor = Math.max(SPACED_REPETITION.EASE_FACTOR_MIN, Math.min(SPACED_REPETITION.EASE_FACTOR_MAX, easeFactor))

    const nextReviewDate = new Date()
    nextReviewDate.setDate(nextReviewDate.getDate() + interval)

    reviewRecords.value[itemId] = {
      ...existing,
      ...record,
      interval: Math.ceil(interval),
      easeFactor,
      nextReview: nextReviewDate.toISOString(),
      reviewCount: existing.reviewCount + 1,
      lastReview: new Date().toISOString()
    }

    storage.setItem('review_records', reviewRecords.value)
  }

  /**
   * 取得複習記錄
   * @param {string} itemId - 項目 ID
   */
  const getReviewRecord = (itemId) => {
    return reviewRecords.value[itemId] || null
  }

  /**
   * 取得待複習項目
   */
  const getReviewQueue = () => {
    const now = new Date()
    return Object.entries(reviewRecords.value)
      .filter(([_, record]) => new Date(record.nextReview) <= now)
      .map(([id, record]) => ({ id, ...record }))
      .sort((a, b) => new Date(a.nextReview) - new Date(b.nextReview))
  }

  /**
   * 重設進度（危險操作）
   */
  const resetProgress = () => {
    lessonsProgress.value = {}
    kanaProgress.value = null
    reviewRecords.value = {}
    storage.removeItem('lessons_progress')
    storage.removeItem('kana_progress')
    storage.removeItem('review_records')
  }

  initializeProgress()

  return {
    lessonsProgress: computed(() => lessonsProgress.value),
    kanaProgress: computed(() => kanaProgress.value),
    reviewRecords: computed(() => reviewRecords.value),
    updateSentenceProgress,
    getSentenceProgress,
    calculateLessonsProgress,
    updateKanaProgress,
    getKanaProgress,
    addReviewRecord,
    getReviewRecord,
    getReviewQueue,
    resetProgress
  }
}
