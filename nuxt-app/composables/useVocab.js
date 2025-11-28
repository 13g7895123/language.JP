/**
 * 單字資料管理 Composable
 * 管理日文單字庫和查詢
 * 
 * @module useVocab
 */

import { ref, computed } from 'vue'
import vocabData from '~/assets/data/vocabulary.json'
import { useStorage } from './useStorage'

const vocabulary = ref([])
const isLoading = ref(false)
const error = ref(null)

/**
 * 單字管理 Composable
 * @returns {Object} 單字操作介面
 */
export const useVocab = () => {
  const storage = useStorage()

  /**
   * 初始化單字資料
   */
  const initialize = async () => {
    isLoading.value = true
    error.value = null

    try {
      let cachedVocab = storage.getItem('lessons_vocabulary', null)
      
      if (!cachedVocab || cachedVocab.length === 0) {
        cachedVocab = vocabData
        storage.setItem('lessons_vocabulary', cachedVocab)
      }

      vocabulary.value = cachedVocab
    } catch (err) {
      console.error('[useVocab] 初始化失敗:', err)
      error.value = '無法載入單字資料'
      vocabulary.value = vocabData
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 根據 ID 取得單字
   * @param {string} id - 單字 ID
   */
  const getWordById = (id) => {
    return vocabulary.value.find(w => w.id === id)
  }

  /**
   * 搜尋單字（日文、漢字或英文）
   * @param {string} query - 搜尋字詞
   */
  const searchWords = (query) => {
    const q = query.toLowerCase()
    return vocabulary.value.filter(w =>
      w.word.includes(query) ||
      w.kanji.includes(query) ||
      w.hiragana.includes(query) ||
      w.meaning.toLowerCase().includes(q)
    )
  }

  /**
   * 根據詞性篩選
   * @param {string} partOfSpeech - 詞性
   */
  const getWordsByPartOfSpeech = (partOfSpeech) => {
    return vocabulary.value.filter(w => w.partOfSpeech === partOfSpeech)
  }

  /**
   * 取得所有單字
   */
  const getAllWords = () => {
    return vocabulary.value
  }

  /**
   * 清除錯誤
   */
  const clearError = () => {
    error.value = null
  }

  /**
   * 根據日文單字取得詞彙
   * @param {string} word - 日文單字
   * @returns {Object|undefined} 詞彙資料
   */
  const getVocabByWord = (word) => {
    return vocabulary.value.find(w =>
      w.word === word ||
      w.kanji === word ||
      w.hiragana === word
    )
  }

  initialize()

  return {
    vocabulary: computed(() => vocabulary.value),
    isLoading: computed(() => isLoading.value),
    error: computed(() => error.value),
    getWordById,
    searchWords,
    getWordsByPartOfSpeech,
    getAllWords,
    getVocabByWord,
    clearError
  }
}
