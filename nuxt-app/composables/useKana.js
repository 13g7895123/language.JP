import kanaData from '~/assets/data/kana.json'
import { useStorage } from './useStorage'

const { getFromStorage, saveToStorage } = useStorage()

/**
 * 50音資料管理 Composable
 * 提供平假名和片假名的查詢、進度追蹤和測驗邏輯
 */
export const useKana = () => {
  /**
   * 獲取所有平假名字符
   * @returns {Array} 平假名數組
   */
  const getHiragana = () => {
    return kanaData.hiragana || []
  }

  /**
   * 獲取所有片假名字符
   * @returns {Array} 片假名數組
   */
  const getKatakana = () => {
    return kanaData.katakana || []
  }

  /**
   * 獲取單個平假名
   * @param {string} id - 平假名 ID (如 'h001')
   * @returns {Object|null} 平假名對象或 null
   */
  const getHiraganaById = (id) => {
    return kanaData.hiragana.find(kana => kana.id === id) || null
  }

  /**
   * 獲取單個片假名
   * @param {string} id - 片假名 ID (如 'k001')
   * @returns {Object|null} 片假名對象或 null
   */
  const getKatakanaById = (id) => {
    return kanaData.katakana.find(kana => kana.id === id) || null
  }

  /**
   * 按羅馬字搜尋平假名
   * @param {string} romaji - 羅馬字 (如 'ka', 'ki')
   * @returns {Array} 匹配的平假名數組
   */
  const searchHiraganaByRomaji = (romaji) => {
    return kanaData.hiragana.filter(kana => 
      kana.romaji.toLowerCase().includes(romaji.toLowerCase())
    )
  }

  /**
   * 按羅馬字搜尋片假名
   * @param {string} romaji - 羅馬字
   * @returns {Array} 匹配的片假名數組
   */
  const searchKatakanaByRomaji = (romaji) => {
    return kanaData.katakana.filter(kana => 
      kana.romaji.toLowerCase().includes(romaji.toLowerCase())
    )
  }

  /**
   * 按難度級別篩選平假名
   * @param {string} difficulty - 難度等級 ('beginner', 'intermediate', 'advanced')
   * @returns {Array} 篩選後的平假名數組
   */
  const filterHiraganaByDifficulty = (difficulty) => {
    return kanaData.hiragana.filter(kana => kana.difficulty === difficulty)
  }

  /**
   * 按難度級別篩選片假名
   * @param {string} difficulty - 難度等級
   * @returns {Array} 篩選後的片假名數組
   */
  const filterKatakanaByDifficulty = (difficulty) => {
    return kanaData.katakana.filter(kana => kana.difficulty === difficulty)
  }

  /**
   * 獲取測驗進度
   * @returns {Object} 進度對象 { hiraganaLearned, katakanaLearned, completionRate }
   */
  const getProgress = () => {
    const hiraganaProgress = getFromStorage('kana_hiragana_progress') || {}
    const katakanaProgress = getFromStorage('kana_katakana_progress') || {}
    
    const hiraganaLearned = Object.values(hiraganaProgress).filter(p => p.score >= 70).length
    const katakanaLearned = Object.values(katakanaProgress).filter(p => p.score >= 70).length
    
    const totalKana = 46
    const completionRate = Math.round(((hiraganaLearned + katakanaLearned) / (totalKana * 2)) * 100)
    
    return {
      hiraganaLearned,
      katakanaLearned,
      completionRate,
      totalKana
    }
  }

  /**
   * 保存測驗結果
   * @param {string} type - 類型 ('hiragana' 或 'katakana')
   * @param {string} kanaId - 50音 ID
   * @param {number} score - 分數 (0-100)
   */
  const saveQuizResult = (type, kanaId, score) => {
    const key = `kana_${type}_progress`
    const progress = getFromStorage(key) || {}
    
    progress[kanaId] = {
      score,
      timestamp: new Date().toISOString(),
      attempts: (progress[kanaId]?.attempts || 0) + 1
    }
    
    saveToStorage(key, progress)
  }

  /**
   * 獲取特定50音的測驗歷史
   * @param {string} type - 類型
   * @param {string} kanaId - 50音 ID
   * @returns {Object|null} 測驗歷史或 null
   */
  const getQuizHistory = (type, kanaId) => {
    const key = `kana_${type}_progress`
    const progress = getFromStorage(key) || {}
    return progress[kanaId] || null
  }

  /**
   * 獲取測驗建議清單（未達成 70 分的字符）
   * @param {string} type - 類型 ('hiragana' 或 'katakana')
   * @returns {Array} 需要複習的字符
   */
  const getQuizRecommendations = (type) => {
    const key = `kana_${type}_progress`
    const progress = getFromStorage(key) || {}
    const allKana = type === 'hiragana' ? getHiragana() : getKatakana()
    
    return allKana.filter(kana => {
      const history = progress[kana.id]
      return !history || history.score < 70
    })
  }

  /**
   * 重置進度（用於重新開始學習）
   * @param {string} type - 類型或 'all' 重置全部
   */
  const resetProgress = (type = 'all') => {
    if (type === 'hiragana' || type === 'all') {
      saveToStorage('kana_hiragana_progress', {})
    }
    if (type === 'katakana' || type === 'all') {
      saveToStorage('kana_katakana_progress', {})
    }
  }

  /**
   * 檢查是否完成50音課程（通過 80% 測驗）
   * @returns {boolean} 是否完成
   */
  const isKanaCourseComplete = () => {
    const { completionRate } = getProgress()
    return completionRate >= 80
  }

  /**
   * 獲取推薦的日常學習計畫
   * @returns {Array} 今日建議學習的字符
   */
  const getDailyRecommendation = () => {
    const { completionRate } = getProgress()
    const dailyTarget = kanaData.statistics.dailyTarget
    
    if (completionRate >= 100) {
      return [] // 已完成
    }
    
    const hiraganaRecs = getQuizRecommendations('hiragana').slice(0, dailyTarget / 2)
    const katakanaRecs = getQuizRecommendations('katakana').slice(0, dailyTarget / 2)
    
    return [...hiraganaRecs, ...katakanaRecs]
  }

  return {
    getHiragana,
    getKatakana,
    getHiraganaById,
    getKatakanaById,
    searchHiraganaByRomaji,
    searchKatakanaByRomaji,
    filterHiraganaByDifficulty,
    filterKatakanaByDifficulty,
    getProgress,
    saveQuizResult,
    getQuizHistory,
    getQuizRecommendations,
    resetProgress,
    isKanaCourseComplete,
    getDailyRecommendation
  }
}
