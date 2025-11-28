/**
 * 認證管理 Composable
 * 負責使用者認證邏輯和狀態管理
 * 
 * @module useAuth
 */

import { useApi } from './useApi'
import { useStorage } from './useStorage'
import { ref, computed } from 'vue'

const user = ref(null)
const token = ref(null)
const isLoading = ref(false)
const error = ref(null)

/**
 * 認證管理 Composable
 * @returns {Object} 認證操作介面
 */
export const useAuth = () => {
  const api = useApi()
  const storage = useStorage()

  // 初始化認證狀態
  const initializeAuth = () => {
    user.value = storage.getItem('auth_user', null)
    token.value = storage.getItem('auth_token', null)
  }

  /**
   * 檢查是否已登入
   */
  const isAuthenticated = computed(() => {
    return user.value !== null && token.value !== null
  })

  /**
   * 使用者登入
   * @param {string} email - Email
   * @param {string} password - 密碼
   * @returns {Promise<boolean>} 是否成功
   */
  const login = async (email, password) => {
    isLoading.value = true
    error.value = null

    try {
      const result = await api.login({ email, password })
      
      if (result.success) {
        user.value = result.user
        token.value = result.token
        storage.setItem('auth_user', result.user)
        storage.setItem('auth_token', result.token)
        return true
      } else {
        error.value = result.error || '登入失敗'
        return false
      }
    } catch (err) {
      error.value = err.message || '登入發生錯誤'
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 使用者註冊
   * @param {Object} data - 註冊資料 {email, password, name, level}
   * @returns {Promise<boolean>} 是否成功
   */
  const register = async (data) => {
    isLoading.value = true
    error.value = null

    try {
      const result = await api.register(data)
      
      if (result.success) {
        user.value = result.user
        token.value = result.token
        storage.setItem('auth_user', result.user)
        storage.setItem('auth_token', result.token)
        return true
      } else {
        error.value = result.error || '註冊失敗'
        return false
      }
    } catch (err) {
      error.value = err.message || '註冊發生錯誤'
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 使用者登出
   */
  const logout = async () => {
    isLoading.value = true
    error.value = null

    try {
      await api.logout()
      user.value = null
      token.value = null
      storage.removeItem('auth_user')
      storage.removeItem('auth_token')
    } catch (err) {
      console.error('[useAuth] 登出錯誤:', err)
      error.value = '登出發生錯誤'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 更新使用者資料
   * @param {Object} updates - 更新資料
   */
  const updateUser = (updates) => {
    if (user.value) {
      user.value = { ...user.value, ...updates }
      storage.setItem('auth_user', user.value)
    }
  }

  /**
   * 清除錯誤
   */
  const clearError = () => {
    error.value = null
  }

  // 初始化
  initializeAuth()

  return {
    user: computed(() => user.value),
    token: computed(() => token.value),
    isAuthenticated,
    isLoading: computed(() => isLoading.value),
    error: computed(() => error.value),
    login,
    register,
    logout,
    updateUser,
    clearError
  }
}
