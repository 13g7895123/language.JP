/**
 * 文法資料管理 Composable
 * 管理文法規則和詳解
 * 
 * @module useGrammar
 */

import { ref, computed } from 'vue'
import grammarData from '~/assets/data/grammar.json'
import { useStorage } from './useStorage'

const grammar = ref([])
const isLoading = ref(false)
const error = ref(null)

/**
 * 文法管理 Composable
 * @returns {Object} 文法操作介面
 */
export const useGrammar = () => {
  const storage = useStorage()

  /**
   * 初始化文法資料
   */
  const initialize = async () => {
    isLoading.value = true
    error.value = null

    try {
      let cachedGrammar = storage.getItem('lessons_grammar', null)
      
      if (!cachedGrammar || cachedGrammar.length === 0) {
        cachedGrammar = grammarData
        storage.setItem('lessons_grammar', cachedGrammar)
      }

      grammar.value = cachedGrammar
    } catch (err) {
      console.error('[useGrammar] 初始化失敗:', err)
      error.value = '無法載入文法資料'
      grammar.value = grammarData
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 根據 ID 取得文法規則
   * @param {string} id - 文法 ID
   */
  const getGrammarById = (id) => {
    return grammar.value.find(g => g.id === id)
  }

  /**
   * 搜尋文法規則（模式或說明）
   * @param {string} query - 搜尋字詞
   */
  const searchGrammar = (query) => {
    const q = query.toLowerCase()
    return grammar.value.filter(g =>
      g.pattern.toLowerCase().includes(q) ||
      g.explanation.toLowerCase().includes(q)
    )
  }

  /**
   * 根據等級篩選文法
   * @param {string} level - 等級 (beginner, intermediate, advanced)
   */
  const getGrammarByLevel = (level) => {
    return grammar.value.filter(g => g.level === level)
  }

  /**
   * 取得與句子相關的文法
   * @param {string} sentenceId - 句子 ID
   */
  const getGrammarForSentence = (sentenceId) => {
    return grammar.value.filter(g =>
      g.relatedSentences && g.relatedSentences.includes(sentenceId)
    )
  }

  /**
   * 取得所有文法規則
   */
  const getAllGrammar = () => {
    return grammar.value
  }

  /**
   * 清除錯誤
   */
  const clearError = () => {
    error.value = null
  }

  initialize()

  return {
    grammar: computed(() => grammar.value),
    isLoading: computed(() => isLoading.value),
    error: computed(() => error.value),
    getGrammarById,
    searchGrammar,
    getGrammarByLevel,
    getGrammarForSentence,
    getAllGrammar,
    clearError
  }
}
