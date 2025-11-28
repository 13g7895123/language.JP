<template>
  <div :class="['kana-card', { completed: isCompleted }]">
    <div class="card-header">
      <span v-if="isCompleted" class="badge-completed">✓ 已完成</span>
      <span class="difficulty-badge" :class="`difficulty-${kana.difficulty}`">
        {{ difficultyLabel }}
      </span>
    </div>

    <div class="card-main">
      <div class="kana-display">
        <div class="kana-character">{{ kana.character }}</div>
        <div class="kana-romaji">{{ kana.romaji }}</div>
      </div>

      <div class="kana-info">
        <div class="info-row">
          <span class="label">發音:</span>
          <span class="value">{{ kana.pronunciation }}</span>
          <button class="btn-audio" @click="playPronunciation" title="播放發音">🔊</button>
        </div>

        <div class="info-row">
          <span class="label">筆劃:</span>
          <span class="value">{{ kana.strokeCount }}</span>
        </div>

        <div class="info-row">
          <span class="label">例詞:</span>
          <span class="value">{{ kana.example }}</span>
        </div>

        <div class="info-row">
          <span class="label">意義:</span>
          <span class="value">{{ kana.exampleMeaning }}</span>
        </div>

        <div class="info-row mnemonic">
          <span class="label">💡 助記法:</span>
          <span class="value">{{ kana.mnemonic }}</span>
        </div>
      </div>
    </div>

    <div class="card-actions">
      <button 
        class="btn-quiz"
        @click="$emit('quiz')"
      >
        測試
      </button>
      <button 
        v-if="hasProgress"
        class="btn-history"
        @click="showHistory = !showHistory"
      >
        歷史記錄
      </button>
    </div>

    <div v-if="showHistory && progressData" class="progress-section">
      <p><strong>最高分:</strong> {{ progressData.score }}%</p>
      <p><strong>嘗試次數:</strong> {{ progressData.attempts }}</p>
      <p><strong>上次學習:</strong> {{ formatDate(progressData.timestamp) }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useKana } from '~/composables/useKana'

const props = defineProps({
  kana: {
    type: Object,
    required: true
  },
  type: {
    type: String,
    default: 'hiragana'
  }
})

const emit = defineEmits(['quiz'])

const { getQuizHistory } = useKana()

const showHistory = ref(false)

const difficultyLabel = computed(() => {
  const labels = {
    beginner: '初級',
    intermediate: '中級',
    advanced: '高級'
  }
  return labels[props.kana.difficulty] || '未分級'
})

const progressData = computed(() => {
  return getQuizHistory(props.type, props.kana.id)
})

const isCompleted = computed(() => {
  return progressData.value && progressData.value.score >= 70
})

const hasProgress = computed(() => {
  return !!progressData.value
})

const playPronunciation = () => {
  // 使用 Web Speech API
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(props.kana.pronunciation)
    utterance.lang = 'ja-JP'
    speechSynthesis.speak(utterance)
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('zh-TW')
}
</script>

<style scoped>
.kana-card {
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  transition: all 0.3s;
}

.kana-card:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

.kana-card.completed {
  border-color: #4caf50;
  background: #f1f8f4;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.badge-completed {
  background: #4caf50;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
}

.difficulty-badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.difficulty-beginner {
  background: #c8e6c9;
  color: #2e7d32;
}

.difficulty-intermediate {
  background: #fff9c4;
  color: #f57f17;
}

.difficulty-advanced {
  background: #ffccbc;
  color: #d84315;
}

.card-main {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.kana-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 80px;
  background: #f5f5f5;
  border-radius: 6px;
  padding: 12px;
}

.kana-character {
  font-size: 48px;
  font-weight: bold;
  color: #333;
  line-height: 1;
}

.kana-romaji {
  font-size: 14px;
  color: #999;
  margin-top: 4px;
}

.kana-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-row {
  display: flex;
  gap: 12px;
  font-size: 14px;
}

.info-row.mnemonic {
  padding: 8px;
  background: #fff3e0;
  border-radius: 4px;
}

.label {
  font-weight: 600;
  color: #666;
  min-width: 60px;
}

.value {
  color: #333;
  flex: 1;
}

.btn-audio {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 0 4px;
  transition: transform 0.2s;
}

.btn-audio:hover {
  transform: scale(1.2);
}

.card-actions {
  display: flex;
  gap: 8px;
}

.btn-quiz,
.btn-history {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  font-size: 13px;
}

.btn-quiz {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-quiz:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-history {
  background: #f0f0f0;
  color: #333;
}

.btn-history:hover {
  background: #e0e0e0;
}

.progress-section {
  background: #f5f5f5;
  border-radius: 4px;
  padding: 12px;
  margin-top: 12px;
  font-size: 13px;
  color: #666;
}

.progress-section p {
  margin: 4px 0;
}
</style>
