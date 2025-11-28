<template>
  <div class="lesson-container" v-if="currentSentence">
    <AppHeader />

    <div class="lesson-content">
      <div class="lesson-header">
        <h1>課程 #{{ currentSentence.id }}</h1>
        <div class="breadcrumb">
          <NuxtLink to="/">首頁</NuxtLink>
          <span> / </span>
          <span>對話句子</span>
        </div>
      </div>

      <div class="lesson-main">
        <div class="sentence-section">
          <SentenceCard :sentence="currentSentence" @word-click="onWordSelected" />
        </div>

        <div class="details-section">
          <div class="grammar-panel">
            <h2>相關文法</h2>
            <div class="grammar-list">
              <GrammarDetail 
                v-for="grammar in relatedGrammar" 
                :key="grammar.id"
                :grammar="grammar"
              />
            </div>
          </div>

          <div class="vocabulary-panel">
            <h2>句子中的詞彙</h2>
            <div class="vocab-grid">
              <VocabCard 
                v-for="word in sentenceVocab" 
                :key="word.id"
                :vocab="word"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-navigation">
        <NuxtLink 
          v-if="previousSentence" 
          :to="`/lesson/${previousSentence.id}`"
          class="btn-nav btn-prev"
        >
          ← 上一課
        </NuxtLink>
        <NuxtLink 
          to="/"
          class="btn-nav btn-home"
        >
          回首頁
        </NuxtLink>
        <NuxtLink 
          v-if="nextSentence" 
          :to="`/lesson/${nextSentence.id}`"
          class="btn-nav btn-next"
        >
          下一課 →
        </NuxtLink>
      </div>
    </div>

    <AppFooter />
  </div>

  <div v-else class="lesson-loading">
    <LoadingSpinner message="載入課程中..." />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useLessonsStore } from '~/stores/lessons'
import { useGrammar } from '~/composables/useGrammar'
import { useVocab } from '~/composables/useVocab'
import SentenceCard from '~/components/lesson/SentenceCard.vue'
import GrammarDetail from '~/components/lesson/GrammarDetail.vue'
import VocabCard from '~/components/lesson/VocabCard.vue'
import AppHeader from '~/components/common/AppHeader.vue'
import AppFooter from '~/components/common/AppFooter.vue'
import LoadingSpinner from '~/components/common/LoadingSpinner.vue'

definePageMeta({
  layout: 'default'
})

const route = useRoute()
const lessonsStore = useLessonsStore()
const { getGrammarById } = useGrammar()
const { getVocabByWord } = useVocab()

const sentenceId = computed(() => route.params.id)

const currentSentence = computed(() => {
  return lessonsStore.getSentenceById(sentenceId.value)
})

const relatedGrammar = computed(() => {
  if (!currentSentence.value) return []
  const grammarPoints = currentSentence.value.grammarPoints
  // 確保 grammarPoints 是陣列
  if (!Array.isArray(grammarPoints)) return []
  return grammarPoints
    .map(grammarId => getGrammarById(grammarId))
    .filter(Boolean)
})

const sentenceVocab = computed(() => {
  if (!currentSentence.value) return []
  // Extract words from the sentence
  const words = currentSentence.value.japanese.split('').slice(0, 5)
  return words.map(word => getVocabByWord(word)).filter(Boolean)
})

const previousSentence = computed(() => {
  if (!currentSentence.value) return null
  const sentences = lessonsStore.sentences
  const currentIndex = sentences.findIndex(s => s.id === sentenceId.value)
  return currentIndex > 0 ? sentences[currentIndex - 1] : null
})

const nextSentence = computed(() => {
  if (!currentSentence.value) return null
  const sentences = lessonsStore.sentences
  const currentIndex = sentences.findIndex(s => s.id === sentenceId.value)
  return currentIndex < sentences.length - 1 ? sentences[currentIndex + 1] : null
})

onMounted(() => {
  lessonsStore.initialize()
})
</script>

<style scoped>
.lesson-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.lesson-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 40px 20px;
}

.lesson-header {
  margin-bottom: 30px;
}

.lesson-header h1 {
  font-size: 32px;
  color: #333;
  margin-bottom: 8px;
}

.breadcrumb {
  font-size: 14px;
  color: #999;
}

.breadcrumb a {
  color: #667eea;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.lesson-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

@media (max-width: 968px) {
  .lesson-main {
    grid-template-columns: 1fr;
  }
}

.sentence-section {
  display: flex;
  align-items: flex-start;
}

.details-section {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.grammar-panel,
.vocabulary-panel {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.grammar-panel h2,
.vocabulary-panel h2 {
  font-size: 18px;
  color: #333;
  margin-bottom: 16px;
  border-bottom: 2px solid #667eea;
  padding-bottom: 8px;
}

.grammar-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vocab-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.lesson-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

.lesson-navigation {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding-top: 30px;
  border-top: 1px solid #eee;
}

@media (max-width: 600px) {
  .lesson-navigation {
    grid-template-columns: 1fr;
  }
}

.btn-nav {
  padding: 12px 24px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  text-align: center;
  transition: all 0.3s;
}

.btn-prev,
.btn-next {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-prev:hover,
.btn-next:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-home {
  background: #f0f0f0;
  color: #333;
}

.btn-home:hover {
  background: #e0e0e0;
}
</style>
