/**
 * Pinia 對話句子狀態儲存
 * 
 * @module stores/lessons
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import sentencesData from '~/assets/data/sentences.json'
import { useStorage } from '../composables/useStorage'

export const useLessonsStore = defineStore('lessons', () => {
  const storage = useStorage()

  // 狀態
  const sentences = ref([])
  const currentSentence = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  // 計算屬性
  const sentencesCount = computed(() => sentences.value.length)

  // 初始化
  const initialize = () => {
    let cachedSentences = storage.getItem('lessons_sentences', null)
    if (!cachedSentences || cachedSentences.length === 0) {
      cachedSentences = sentencesData
      storage.setItem('lessons_sentences', cachedSentences)
    }
    sentences.value = cachedSentences
  }

  // 動作
  const getAllSentences = () => {
    return sentences.value
  }

  const getSentenceById = (id) => {
    return sentences.value.find(s => s.id === id)
  }

  const getSentencesByDifficulty = (difficulty) => {
    return sentences.value.filter(s => s.difficulty === difficulty)
  }

  const searchSentences = (query) => {
    const q = query.toLowerCase()
    return sentences.value.filter(s =>
      s.japanese.includes(query) ||
      s.romaji.toLowerCase().includes(q) ||
      s.english.toLowerCase().includes(q)
    )
  }

  const setCurrentSentence = (id) => {
    currentSentence.value = getSentenceById(id)
  }

  const clearError = () => {
    error.value = null
  }

  initialize()

  return {
    sentences,
    currentSentence,
    isLoading,
    error,
    sentencesCount,
    initialize,
    getAllSentences,
    getSentenceById,
    getSentencesByDifficulty,
    searchSentences,
    setCurrentSentence,
    clearError
  }
})
