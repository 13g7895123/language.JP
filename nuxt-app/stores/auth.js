/**
 * Pinia 認證狀態儲存
 * 
 * @module stores/auth
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useApi } from '../composables/useApi'
import { useStorage } from '../composables/useStorage'

export const useAuthStore = defineStore('auth', () => {
  const api = useApi()
  const storage = useStorage()

  // 狀態
  const user = ref(null)
  const token = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  // 計算屬性
  const isAuthenticated = computed(() => {
    return user.value !== null && token.value !== null
  })

  // 初始化
  const initialize = () => {
    user.value = storage.getItem('auth_user', null)
    token.value = storage.getItem('auth_token', null)
  }

  // 動作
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
      console.error('[useAuthStore] 登出錯誤:', err)
      error.value = '登出發生錯誤'
    } finally {
      isLoading.value = false
    }
  }

  const updateUser = (updates) => {
    if (user.value) {
      user.value = { ...user.value, ...updates }
      storage.setItem('auth_user', user.value)
    }
  }

  const clearError = () => {
    error.value = null
  }

  // 初始化
  initialize()

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    initialize,
    login,
    register,
    logout,
    updateUser,
    clearError
  }
})
