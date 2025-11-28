/**
 * 使用者資料管理 Composable
 * 
 * @module useUser
 */

import { ref, computed } from 'vue'
import { useStorage } from './useStorage'

const userProfile = ref(null)
const isLoading = ref(false)
const error = ref(null)

/**
 * 使用者資料管理 Composable
 * @returns {Object} 使用者操作介面
 */
export const useUser = () => {
  const storage = useStorage()

  /**
   * 初始化使用者資料
   */
  const initializeProfile = () => {
    userProfile.value = storage.getItem('user_profile', null)
  }

  /**
   * 取得使用者資料
   */
  const getProfile = () => {
    return userProfile.value
  }

  /**
   * 更新使用者資料
   * @param {Object} updates - 更新資料
   */
  const updateProfile = (updates) => {
    if (!userProfile.value) {
      userProfile.value = {}
    }
    userProfile.value = {
      ...userProfile.value,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    storage.setItem('user_profile', userProfile.value)
  }

  /**
   * 取得學習統計
   */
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
      totalStudyTime: userProfile.value?.totalStudyTime || 0
    }
  }

  /**
   * 更新學習時間
   * @param {number} minutes - 增加的分鐘數
   */
  const addStudyTime = (minutes) => {
    const current = userProfile.value?.totalStudyTime || 0
    updateProfile({ totalStudyTime: current + minutes })
  }

  /**
   * 清除錯誤
   */
  const clearError = () => {
    error.value = null
  }

  initializeProfile()

  return {
    userProfile: computed(() => userProfile.value),
    isLoading: computed(() => isLoading.value),
    error: computed(() => error.value),
    getProfile,
    updateProfile,
    getStatistics,
    addStudyTime,
    clearError
  }
}
