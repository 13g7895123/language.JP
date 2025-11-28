/**
 * 格式化工具
 * 提供通用的格式化函數
 * 
 * @module formatters
 */

/**
 * 格式化日期為 YYYY-MM-DD
 * @param {Date|string} date - 日期
 * @returns {string} 格式化後的日期
 */
export const formatDate = (date) => {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 格式化時間為 HH:MM:SS
 * @param {Date|string} date - 日期
 * @returns {string} 格式化後的時間
 */
export const formatTime = (date) => {
  const d = new Date(date)
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')
  return `${hours}:${minutes}:${seconds}`
}

/**
 * 格式化日期時間為 YYYY-MM-DD HH:MM:SS
 * @param {Date|string} date - 日期
 * @returns {string} 格式化後的日期時間
 */
export const formatDateTime = (date) => {
  return `${formatDate(date)} ${formatTime(date)}`
}

/**
 * 格式化時間差（相對時間）
 * @param {Date|string} date - 日期
 * @returns {string} 相對時間描述
 */
export const formatRelativeTime = (date) => {
  const now = new Date()
  const d = new Date(date)
  const diffMs = now - d
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSecs < 60) return '剛才'
  if (diffMins < 60) return `${diffMins} 分鐘前`
  if (diffHours < 24) return `${diffHours} 小時前`
  if (diffDays < 7) return `${diffDays} 天前`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} 週前`
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} 個月前`
  return `${Math.floor(diffDays / 365)} 年前`
}

/**
 * 格式化百分比
 * @param {number} value - 數值 (0-1)
 * @param {number} decimals - 小數位數 (預設 0)
 * @returns {string} 百分比字串
 */
export const formatPercent = (value, decimals = 0) => {
  return `${(value * 100).toFixed(decimals)}%`
}

/**
 * 截斷文字
 * @param {string} text - 文字
 * @param {number} maxLength - 最大長度
 * @param {string} suffix - 後綴 (預設 '...')
 * @returns {string} 截斷後的文字
 */
export const truncateText = (text, maxLength, suffix = '...') => {
  return text && text.length > maxLength ? text.substring(0, maxLength) + suffix : text
}

/**
 * 首字母大寫
 * @param {string} text - 文字
 * @returns {string} 格式化後的文字
 */
export const capitalize = (text) => {
  return text && text.length > 0 ? text.charAt(0).toUpperCase() + text.slice(1) : text
}

/**
 * 數字加千位分隔符
 * @param {number} num - 數字
 * @returns {string} 格式化後的數字
 */
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
