/**
 * API 介面層 - RESTful API 預留介面
 * 目前使用模擬資料，預留未來後端整合
 * 
 * @module useApi
 */

import { useStorage } from './useStorage'

/**
 * API 操作 Composable
 * 提供統一的 API 介面，支援本地儲存與未來的後端整合
 * 
 * @returns {Object} API 操作介面
 */
export const useApi = () => {
  const storage = useStorage()

  // ==================== 認證 API ====================

  /**
   * 使用者登入
   * @param {Object} credentials - 登入憑證 {email, password}
   * @returns {Promise<Object>} {success, user, token, error?}
   */
  const login = async (credentials) => {
    try {
      // TODO: 替換為實際後端 API
      // const response = await fetch('/api/auth/login', {...})
      
      // 目前使用模擬資料
      const mockUser = {
        id: 'user-001',
        email: credentials.email,
        name: credentials.email.split('@')[0],
        level: 'beginner',
        createdAt: new Date().toISOString()
      }
      const mockToken = 'mock-token-' + Date.now()

      storage.setItem('auth_user', mockUser)
      storage.setItem('auth_token', mockToken)

      return { success: true, user: mockUser, token: mockToken }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  /**
   * 使用者註冊
   * @param {Object} data - 註冊資料 {email, password, name, level}
   * @returns {Promise<Object>} {success, user, token, error?}
   */
  const register = async (data) => {
    try {
      // TODO: 替換為實際後端 API
      // const response = await fetch('/api/auth/register', {...})
      
      const mockUser = {
        id: 'user-' + Date.now(),
        email: data.email,
        name: data.name,
        level: data.level || 'beginner',
        createdAt: new Date().toISOString()
      }
      const mockToken = 'mock-token-' + Date.now()

      storage.setItem('auth_user', mockUser)
      storage.setItem('auth_token', mockToken)

      return { success: true, user: mockUser, token: mockToken }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  /**
   * 使用者登出
   * @returns {Promise<boolean>} 是否成功
   */
  const logout = async () => {
    try {
      storage.removeItem('auth_user')
      storage.removeItem('auth_token')
      return true
    } catch (error) {
      console.error('[useApi] 登出失敗:', error)
      return false
    }
  }

  /**
   * 獲取目前登入使用者
   * @returns {Object|null} 使用者資料或 null
   */
  const getCurrentUser = () => {
    return storage.getItem('auth_user', null)
  }

  // ==================== 課程 API ====================

  /**
   * 取得所有對話句子
   * @returns {Promise<Array>} 對話句子列表
   */
  const fetchSentences = async () => {
    try {
      // TODO: 替換為實際後端 API
      // const response = await fetch('/api/lessons/sentences')
      
      // 目前從靜態資料或 localStorage 取得
      return storage.getItem('lessons_sentences', [])
    } catch (error) {
      console.error('[useApi] 取得對話句子失敗:', error)
      return []
    }
  }

  /**
   * 取得對話句子詳情
   * @param {string} id - 句子 ID
   * @returns {Promise<Object>} 句子詳情
   */
  const fetchSentence = async (id) => {
    try {
      // TODO: 替換為實際後端 API
      // const response = await fetch(`/api/lessons/sentences/${id}`)
      
      const sentences = storage.getItem('lessons_sentences', [])
      return sentences.find(s => s.id === id) || null
    } catch (error) {
      console.error('[useApi] 取得句子詳情失敗:', error)
      return null
    }
  }

  /**
   * 更新對話句子進度
   * @param {string} sentenceId - 句子 ID
   * @param {Object} progress - 進度資料
   * @returns {Promise<Object>} 更新結果
   */
  const updateSentenceProgress = async (sentenceId, progress) => {
    try {
      // TODO: 替換為實際後端 API
      // const response = await fetch(`/api/lessons/sentences/${sentenceId}/progress`, {...})
      
      const progressMap = storage.getItem('lessons_progress', {})
      progressMap[sentenceId] = { ...progress, updatedAt: new Date().toISOString() }
      storage.setItem('lessons_progress', progressMap)

      return { success: true }
    } catch (error) {
      console.error('[useApi] 更新句子進度失敗:', error)
      return { success: false, error: error.message }
    }
  }

  // ==================== 50 音 API ====================

  /**
   * 取得 50 音資料
   * @returns {Promise<Object>} 50 音資料
   */
  const fetchKana = async () => {
    try {
      // TODO: 替換為實際後端 API
      return storage.getItem('kana_data', {})
    } catch (error) {
      console.error('[useApi] 取得 50 音資料失敗:', error)
      return {}
    }
  }

  /**
   * 更新 50 音進度
   * @param {Object} progress - 進度資料
   * @returns {Promise<Object>} 更新結果
   */
  const updateKanaProgress = async (progress) => {
    try {
      // TODO: 替換為實際後端 API
      
      storage.setItem('kana_progress', { ...progress, updatedAt: new Date().toISOString() })
      return { success: true }
    } catch (error) {
      console.error('[useApi] 更新 50 音進度失敗:', error)
      return { success: false, error: error.message }
    }
  }

  // ==================== 複習 API ====================

  /**
   * 取得待複習項目
   * @returns {Promise<Array>} 待複習項目列表
   */
  const fetchReviewQueue = async () => {
    try {
      // TODO: 替換為實際後端 API
      return storage.getItem('review_queue', [])
    } catch (error) {
      console.error('[useApi] 取得複習清單失敗:', error)
      return []
    }
  }

  /**
   * 更新複習記錄
   * @param {string} itemId - 項目 ID
   * @param {Object} record - 複習記錄
   * @returns {Promise<Object>} 更新結果
   */
  const updateReviewRecord = async (itemId, record) => {
    try {
      // TODO: 替換為實際後端 API
      
      const records = storage.getItem('review_records', {})
      records[itemId] = { ...record, updatedAt: new Date().toISOString() }
      storage.setItem('review_records', records)

      return { success: true }
    } catch (error) {
      console.error('[useApi] 更新複習記錄失敗:', error)
      return { success: false, error: error.message }
    }
  }

  return {
    // 認證
    login,
    register,
    logout,
    getCurrentUser,
    
    // 課程
    fetchSentences,
    fetchSentence,
    updateSentenceProgress,
    
    // 50 音
    fetchKana,
    updateKanaProgress,
    
    // 複習
    fetchReviewQueue,
    updateReviewRecord
  }
}
