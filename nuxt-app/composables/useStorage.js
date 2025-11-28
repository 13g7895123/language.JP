/**
 * 儲存抽象層 - LocalStorage 封裝 (SSR 安全)
 * 負責 LocalStorage 讀寫與 SSR 環境檢查
 * 
 * @module useStorage
 */

/**
 * LocalStorage 操作 Composable
 * 使用 process.client 避免 SSR 伺服器端執行
 * 
 * @returns {Object} 儲存操作介面
 */
export const useStorage = () => {
  /**
   * 取得儲存值
   * @param {string} key - 儲存鍵名
   * @param {*} defaultValue - 預設值
   * @returns {*} 儲存值或預設值
   */
  const getItem = (key, defaultValue = null) => {
    if (process.server) return defaultValue
    
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error(`[useStorage] 讀取 ${key} 失敗:`, error)
      return defaultValue
    }
  }

  /**
   * 設定儲存值
   * @param {string} key - 儲存鍵名
   * @param {*} value - 儲存值
   * @returns {boolean} 是否成功
   */
  const setItem = (key, value) => {
    if (process.server) return false
    
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`[useStorage] 儲存 ${key} 失敗:`, error)
      return false
    }
  }

  /**
   * 移除儲存值
   * @param {string} key - 儲存鍵名
   * @returns {boolean} 是否成功
   */
  const removeItem = (key) => {
    if (process.server) return false
    
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`[useStorage] 移除 ${key} 失敗:`, error)
      return false
    }
  }

  /**
   * 清空所有儲存
   * @returns {boolean} 是否成功
   */
  const clear = () => {
    if (process.server) return false
    
    try {
      localStorage.clear()
      return true
    } catch (error) {
      console.error('[useStorage] 清空儲存失敗:', error)
      return false
    }
  }

  return {
    getItem,
    setItem,
    removeItem,
    clear
  }
}
