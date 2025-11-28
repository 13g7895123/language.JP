<template>
  <div v-if="word" class="vocab-card">
    <div class="card-header">
      <div class="word-display">
        <div class="word-kanji">{{ word.kanji }}</div>
        <div class="word-info">
          <div class="word-name">{{ word.word }}</div>
          <div class="word-hiragana">{{ word.hiragana }}</div>
        </div>
      </div>
      <span class="part-of-speech">{{ word.partOfSpeech }}</span>
    </div>

    <div class="card-body">
      <div class="meaning-section">
        <p class="section-label">詞義:</p>
        <p class="meaning">{{ word.meaning }}</p>
      </div>

      <div class="example-section">
        <p class="section-label">例句:</p>
        <div class="example">
          <div class="example-japanese">{{ word.example }}</div>
          <div class="example-meaning">{{ word.exampleMeaning }}</div>
        </div>
      </div>

      <div class="audio-section">
        <AudioPlayer :src="word.audioUrl" />
      </div>
    </div>
  </div>
  <div v-else class="vocab-empty">
    <p>未選擇單字</p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
import AudioPlayer from '~/components/common/AudioPlayer.vue'

defineProps({
  word: {
    type: Object,
    default: null
  }
})
</script>

<style scoped>
.vocab-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.vocab-empty {
  padding: 40px 20px;
  text-align: center;
  color: #999;
  background: white;
  border-radius: 8px;
}

.card-header {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  color: white;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.word-display {
  display: flex;
  align-items: center;
  gap: 12px;
}

.word-kanji {
  font-size: 32px;
  font-weight: bold;
  font-family: 'Hiragino Sans', 'Yu Gothic', sans-serif;
}

.word-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.word-name {
  font-size: 14px;
  font-weight: 600;
}

.word-hiragana {
  font-size: 12px;
  opacity: 0.9;
  font-family: 'Hiragino Sans', 'Yu Gothic', sans-serif;
}

.part-of-speech {
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}

.card-body {
  padding: 20px;
}

.section-label {
  font-weight: 600;
  color: #333;
  font-size: 12px;
  text-transform: uppercase;
  margin-bottom: 8px;
  margin-top: 0;
}

.meaning-section {
  margin-bottom: 16px;
}

.meaning {
  color: #555;
  line-height: 1.6;
  margin: 0;
}

.example-section {
  margin-bottom: 16px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 4px;
}

.example {
  border-left: 3px solid #764ba2;
  padding-left: 12px;
}

.example-japanese {
  font-size: 14px;
  color: #333;
  margin-bottom: 4px;
  font-family: 'Hiragino Sans', 'Yu Gothic', sans-serif;
  font-weight: 500;
}

.example-meaning {
  font-size: 12px;
  color: #888;
  font-style: italic;
}

.audio-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
