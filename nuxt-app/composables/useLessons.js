/**
 * 對話句子資料管理 Composable
 * 管理對話句子的載入、快取和操作
 * 
 * @module useLessons
 */

import { ref, computed } from 'vue'
import sentencesData from '~/assets/data/sentences.json'
import { useStorage } from './useStorage'
import { useApi } from './useApi'

const sentences = ref([])
const currentSentence = ref(null)
const isLoading = ref(false)
const error = ref(null)

/**
 * 對話句子管理 Composable
 * @returns {Object} 對話句子操作介面
 */
export const useLessons = () => {
  const storage = useStorage()
  const api = useApi()

  /**
   * 初始化對話句子資料
   */
  const initialize = async () => {
    isLoading.value = true
    error.value = null

    try {
      // 優先從 localStorage 取得
      let cachedSentences = storage.getItem('lessons_sentences', null)
      
      if (!cachedSentences || cachedSentences.length === 0) {
        // 使用靜態資料
        cachedSentences = sentencesData
        storage.setItem('lessons_sentences', cachedSentences)
      }

      sentences.value = cachedSentences
    } catch (err) {
      console.error('[useLessons] 初始化失敗:', err)
      error.value = '無法載入課程資料'
      sentences.value = sentencesData
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 取得所有對話句子
   */
  const getAllSentences = () => {
    return sentences.value
  }

  /**
   * 根據 ID 取得對話句子
   * @param {string} id - 句子 ID
   */
  const getSentenceById = (id) => {
    return sentences.value.find(s => s.id === id)
  }

  /**
   * 根據難度等級篩選句子
   * @param {string} difficulty - 難度等級
   */
  const getSentencesByDifficulty = (difficulty) => {
    return sentences.value.filter(s => s.difficulty === difficulty)
  }

  /**
   * 搜尋句子（日文或羅馬字）
   * @param {string} query - 搜尋字詞
   */
  const searchSentences = (query) => {
    const q = query.toLowerCase()
    return sentences.value.filter(s =>
      s.japanese.includes(query) ||
      s.romaji.toLowerCase().includes(q) ||
      s.english.toLowerCase().includes(q)
    )
  }

  /**
   * 設定目前句子
   * @param {string} id - 句子 ID
   */
  const setCurrentSentence = (id) => {
    currentSentence.value = getSentenceById(id)
  }

  /**
   * 清除錯誤
   */
  const clearError = () => {
    error.value = null
  }

  // 初始化
  initialize()

  return {
    sentences: computed(() => sentences.value),
    currentSentence: computed(() => currentSentence.value),
    isLoading: computed(() => isLoading.value),
    error: computed(() => error.value),
    getAllSentences,
    getSentenceById,
    getSentencesByDifficulty,
    searchSentences,
    setCurrentSentence,
    clearError
  }
}
