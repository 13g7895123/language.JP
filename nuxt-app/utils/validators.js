/**
 * 資料驗證工具
 * 提供通用的驗證函數
 * 
 * @module validators
 */

/**
 * 驗證 Email 格式
 * @param {string} email - Email 地址
 * @returns {boolean} 是否有效
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * 驗證密碼強度
 * 至少 8 個字元，包含大小寫和數字
 * @param {string} password - 密碼
 * @returns {boolean} 是否有效
 */
export const validatePassword = (password) => {
  return password && password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)
}

/**
 * 驗證使用者名稱
 * 2-20 個字元，只允許字母、數字、下劃線
 * @param {string} username - 使用者名稱
 * @returns {boolean} 是否有效
 */
export const validateUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9_]{2,20}$/
  return usernameRegex.test(username)
}

/**
 * 驗證非空字串
 * @param {string} value - 字串值
 * @returns {boolean} 是否有效
 */
export const validateRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim().length > 0
}

/**
 * 驗證數字範圍
 * @param {number} value - 數值
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {boolean} 是否有效
 */
export const validateRange = (value, min, max) => {
  return Number(value) >= min && Number(value) <= max
}

/**
 * 驗證陣列不為空
 * @param {Array} arr - 陣列
 * @returns {boolean} 是否有效
 */
export const validateArrayNotEmpty = (arr) => {
  return Array.isArray(arr) && arr.length > 0
}
