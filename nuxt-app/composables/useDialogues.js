/**
 * 對話資料管理 Composable
 * 管理短篇對話資料和查詢
 * 
 * @module useDialogues
 */

import { ref, computed } from 'vue'
import dialoguesData from '~/assets/data/dialogues.json'
import { useStorage } from './useStorage'

const dialogues = ref([])
const isLoading = ref(false)
const error = ref(null)

/**
 * 對話管理 Composable
 * @returns {Object} 對話操作介面
 */
export const useDialogues = () => {
  const storage = useStorage()

  /**
   * 初始化對話資料
   */
  const initialize = async () => {
    isLoading.value = true
    error.value = null

    try {
      let cachedDialogues = storage.getItem('lessons_dialogues', null)
      
      if (!cachedDialogues || cachedDialogues.length === 0) {
        cachedDialogues = dialoguesData
        storage.setItem('lessons_dialogues', cachedDialogues)
      }

      dialogues.value = cachedDialogues
    } catch (err) {
      console.error('[useDialogues] 初始化失敗:', err)
      error.value = '無法載入對話資料'
      dialogues.value = dialoguesData
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 根據 ID 取得對話
   * @param {string} id - 對話 ID
   * @returns {Object|undefined} 對話資料
   */
  const getDialogueById = (id) => {
    return dialogues.value.find(d => d.id === id)
  }

  /**
   * 根據情境篩選對話
   * @param {string} situation - 情境類型
   * @returns {Array} 對話列表
   */
  const getDialoguesBySituation = (situation) => {
    return dialogues.value.filter(d => d.situation === situation)
  }

  /**
   * 根據難度篩選對話
   * @param {string} difficulty - 難度等級
   * @returns {Array} 對話列表
   */
  const getDialoguesByDifficulty = (difficulty) => {
    return dialogues.value.filter(d => d.difficulty === difficulty)
  }

  /**
   * 取得所有對話
   * @returns {Array} 所有對話
   */
  const getAllDialogues = () => {
    return dialogues.value
  }

  /**
   * 取得所有情境類型
   * @returns {Array} 情境類型列表
   */
  const getSituations = () => {
    const situations = new Set(dialogues.value.map(d => d.situation))
    return Array.from(situations)
  }

  /**
   * 搜尋對話（標題或情境）
   * @param {string} query - 搜尋字詞
   * @returns {Array} 對話列表
   */
  const searchDialogues = (query) => {
    const q = query.toLowerCase()
    return dialogues.value.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.situation.toLowerCase().includes(q) ||
      d.context.toLowerCase().includes(q)
    )
  }

  /**
   * 清除錯誤
   */
  const clearError = () => {
    error.value = null
  }

  // 自動初始化
  initialize()

  return {
    dialogues: computed(() => dialogues.value),
    isLoading: computed(() => isLoading.value),
    error: computed(() => error.value),
    getDialogueById,
    getDialoguesBySituation,
    getDialoguesByDifficulty,
    getAllDialogues,
    getSituations,
    searchDialogues,
    clearError,
    initialize
  }
}
