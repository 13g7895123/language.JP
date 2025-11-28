/**
 * Pinia 使用者狀態儲存
 * 
 * @module stores/user
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useStorage } from '../composables/useStorage'

export const useUserStore = defineStore('user', () => {
  const storage = useStorage()

  // 狀態
  const profile = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  // 計算屬性
  const hasProfile = computed(() => profile.value !== null)

  // 初始化
  const initialize = () => {
    profile.value = storage.getItem('user_profile', null)
  }

  // 動作
  const updateProfile = (updates) => {
    if (!profile.value) {
      profile.value = {}
    }
    profile.value = {
      ...profile.value,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    storage.setItem('user_profile', profile.value)
  }

  const getStatistics = () => {
    const lessonsProgress = storage.getItem('lessons_progress', {})
    const kanaProgress = storage.getItem('kana_progress', null)
    const reviewRecords = storage.getItem('review_records', {})

    const lessonsCount = Object.keys(lessonsProgress).length
    const lessonsCompleted = Object.values(lessonsProgress).filter(p => p.status === 'completed').length
    const reviewCount = Object.keys(reviewRecords).length

    return {
      lessonsProgress: lessonsCount > 0 ? (lessonsCompleted / lessonsCount) * 100 : 0,
      kanaProgress: kanaProgress?.progress || 0,
      reviewCount,
      totalStudyTime: profile.value?.totalStudyTime || 0
    }
  }

  const addStudyTime = (minutes) => {
    const current = profile.value?.totalStudyTime || 0
    updateProfile({ totalStudyTime: current + minutes })
  }

  const clearError = () => {
    error.value = null
  }

  initialize()

  return {
    profile,
    hasProfile,
    isLoading,
    error,
    initialize,
    updateProfile,
    getStatistics,
    addStudyTime,
    clearError
  }
})
