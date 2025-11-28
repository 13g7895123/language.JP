/**
 * Pinia 進度狀態儲存
 * 
 * @module stores/progress
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useStorage } from '../composables/useStorage'
import { SPACED_REPETITION } from '../utils/constants'

export const useProgressStore = defineStore('progress', () => {
  const storage = useStorage()

  // 狀態
  const lessonsProgress = ref({})
  const kanaProgress = ref(null)
  const reviewRecords = ref({})

  // 計算屬性
  const lessonsProgressPercent = computed(() => {
    const total = Object.keys(lessonsProgress.value).length
    if (total === 0) return 0
    const completed = Object.values(lessonsProgress.value).filter(p => p.status === 'completed').length
    return Math.round((completed / total) * 100)
  })

  const reviewQueueCount = computed(() => {
    const now = new Date()
    return Object.values(reviewRecords.value).filter(
      (record) => new Date(record.nextReview) <= now
    ).length
  })

  // 初始化
  const initialize = () => {
    lessonsProgress.value = storage.getItem('lessons_progress', {})
    kanaProgress.value = storage.getItem('kana_progress', null)
    reviewRecords.value = storage.getItem('review_records', {})
  }

  // 動作
  const updateSentenceProgress = (sentenceId, progress) => {
    lessonsProgress.value[sentenceId] = {
      ...lessonsProgress.value[sentenceId],
      ...progress,
      updatedAt: new Date().toISOString()
    }
    storage.setItem('lessons_progress', lessonsProgress.value)
  }

  const updateKanaProgress = (progress) => {
    kanaProgress.value = {
      ...kanaProgress.value,
      ...progress,
      updatedAt: new Date().toISOString()
    }
    storage.setItem('kana_progress', kanaProgress.value)
  }

  const addReviewRecord = (itemId, record) => {
    const existing = reviewRecords.value[itemId] || {
      interval: 0,
      easeFactor: SPACED_REPETITION.EASE_FACTOR_DEFAULT,
      nextReview: new Date().toISOString(),
      reviewCount: 0
    }

    let interval = existing.interval || 1
    const quality = record.quality || 3

    if (quality < 3) {
      interval = 1
    } else {
      interval = existing.interval * existing.easeFactor
    }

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

  const getReviewQueue = () => {
    const now = new Date()
    return Object.entries(reviewRecords.value)
      .filter(([_, record]) => new Date(record.nextReview) <= now)
      .map(([id, record]) => ({ id, ...record }))
      .sort((a, b) => new Date(a.nextReview) - new Date(b.nextReview))
  }

  const resetProgress = () => {
    lessonsProgress.value = {}
    kanaProgress.value = null
    reviewRecords.value = {}
    storage.removeItem('lessons_progress')
    storage.removeItem('kana_progress')
    storage.removeItem('review_records')
  }

  initialize()

  return {
    lessonsProgress,
    kanaProgress,
    reviewRecords,
    lessonsProgressPercent,
    reviewQueueCount,
    initialize,
    updateSentenceProgress,
    updateKanaProgress,
    addReviewRecord,
    getReviewQueue,
    resetProgress
  }
})
