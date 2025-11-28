<template>
  <div class="kana-quiz">
    <div class="quiz-header">
      <h3>50音測驗</h3>
      <div class="quiz-progress">
        <div class="progress-text">
          {{ currentQuestionIndex + 1 }} / {{ quizQuestions.length }}
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: `${progressPercent}%` }"></div>
        </div>
      </div>
    </div>

    <div v-if="!quizComplete" class="quiz-content">
      <div class="question">
        <p class="question-text">這是哪個{{ typeLabel }}字符？</p>
        <div class="kana-display">
          <span class="kana-large">{{ currentQuestion.character }}</span>
        </div>
      </div>

      <div class="options">
        <button 
          v-for="(option, index) in currentQuestion.options"
          :key="index"
          :class="['btn-option', { 
            selected: selectedAnswer === index,
            correct: selectedAnswer === index && option === currentQuestion.character,
            incorrect: selectedAnswer === index && option !== currentQuestion.character
          }]"
          @click="selectAnswer(index)"
          :disabled="answered"
        >
          <span class="option-char">{{ option }}</span>
          <span class="option-romaji">{{ getRomajiForChar(option) }}</span>
        </button>
      </div>

      <div v-if="answered" class="feedback">
        <div v-if="isCorrect" class="feedback-correct">
          ✓ 正確！
        </div>
        <div v-else class="feedback-incorrect">
          ✗ 錯誤。正確答案是：{{ currentQuestion.character }} ({{ currentQuestion.romaji }})
        </div>
      </div>

      <div v-if="answered" class="quiz-actions">
        <button 
          v-if="currentQuestionIndex < quizQuestions.length - 1"
          class="btn-next"
          @click="nextQuestion"
        >
          下一題
        </button>
        <button 
          v-else
          class="btn-finish"
          @click="finishQuiz"
        >
          完成測驗
        </button>
      </div>
    </div>

    <div v-else class="quiz-result">
      <h3>測驗完成！</h3>
      <div class="score-display">
        <div class="score-number">{{ Math.round(scorePercent) }}%</div>
        <div class="score-message">
          {{ scoreMessage }}
        </div>
      </div>

      <div class="result-stats">
        <p>正確答案：{{ correctCount }} / {{ quizQuestions.length }}</p>
        <p>用時：{{ formatTime(quizTime) }}</p>
      </div>

      <div class="result-actions">
        <button class="btn-retry" @click="retakeQuiz">
          重新測驗
        </button>
        <button class="btn-back" @click="$emit('close')">
          返回
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useKana } from '~/composables/useKana'

const props = defineProps({
  type: {
    type: String,
    default: 'hiragana'
  },
  quantity: {
    type: Number,
    default: 10
  }
})

const emit = defineEmits(['close', 'complete'])

const { 
  getHiragana, 
  getKatakana,
  saveQuizResult 
} = useKana()

const currentQuestionIndex = ref(0)
const selectedAnswer = ref(null)
const answered = ref(false)
const quizComplete = ref(false)
const correctCount = ref(0)
const startTime = ref(Date.now())
const quizTime = ref(0)
const quizQuestions = ref([])

const typeLabel = computed(() => props.type === 'hiragana' ? '平假名' : '片假名')

const progressPercent = computed(() => {
  return ((currentQuestionIndex.value + 1) / quizQuestions.value.length) * 100
})

const currentQuestion = computed(() => {
  return quizQuestions.value[currentQuestionIndex.value]
})

const isCorrect = computed(() => {
  if (selectedAnswer.value === null) return false
  return currentQuestion.value.options[selectedAnswer.value] === currentQuestion.value.character
})

const scorePercent = computed(() => {
  return (correctCount.value / quizQuestions.value.length) * 100
})

const scoreMessage = computed(() => {
  const score = scorePercent.value
  if (score >= 90) return '很好！你掌握得很好！'
  if (score >= 70) return '不錯！繼續加油！'
  if (score >= 50) return '還不錯，多練習會更好！'
  return '需要更多練習。再試試吧！'
})

const formatTime = (ms) => {
  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  return `${minutes}分${seconds % 60}秒`
}

const getRomajiForChar = (char) => {
  const allKana = props.type === 'hiragana' ? getHiragana() : getKatakana()
  const kana = allKana.find(k => k.character === char)
  return kana ? kana.romaji : ''
}

const initializeQuiz = () => {
  const allKana = props.type === 'hiragana' ? getHiragana() : getKatakana()
  
  // 隨機選擇題目
  const shuffled = [...allKana].sort(() => Math.random() - 0.5)
  const selected = shuffled.slice(0, props.quantity)
  
  quizQuestions.value = selected.map(kana => {
    // 生成選項：正確答案 + 3 個隨機干擾項
    const wrongOptions = shuffled
      .filter(k => k.id !== kana.id)
      .slice(0, 3)
    
    const options = [kana, ...wrongOptions]
      .map(k => k.character)
      .sort(() => Math.random() - 0.5)
    
    return {
      ...kana,
      options
    }
  })
  
  currentQuestionIndex.value = 0
  correctCount.value = 0
  startTime.value = Date.now()
}

const selectAnswer = (index) => {
  if (answered.value) return
  
  selectedAnswer.value = index
  answered.value = true
  
  if (isCorrect.value) {
    correctCount.value++
  }
  
  // 儲存結果
  saveQuizResult(props.type, currentQuestion.value.id, isCorrect.value ? 100 : 0)
}

const nextQuestion = () => {
  currentQuestionIndex.value++
  selectedAnswer.value = null
  answered.value = false
}

const finishQuiz = () => {
  quizTime.value = Date.now() - startTime.value
  quizComplete.value = true
  
  const finalScore = Math.round((correctCount.value / quizQuestions.value.length) * 100)
  emit('complete', {
    score: finalScore,
    correct: correctCount.value,
    total: quizQuestions.value.length,
    time: quizTime.value
  })
}

const retakeQuiz = () => {
  currentQuestionIndex.value = 0
  selectedAnswer.value = null
  answered.value = false
  quizComplete.value = false
  correctCount.value = 0
  initializeQuiz()
}

onMounted(() => {
  initializeQuiz()
})

onUnmounted(() => {
  // 清理
})
</script>

<style scoped>
.kana-quiz {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.quiz-header {
  margin-bottom: 24px;
}

.quiz-header h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 12px;
}

.quiz-progress {
  display: flex;
  align-items: center;
  gap: 12px;
}

.progress-text {
  font-size: 14px;
  color: #999;
  min-width: 50px;
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s;
}

.quiz-content {
  margin: 24px 0;
}

.question {
  text-align: center;
  margin-bottom: 32px;
}

.question-text {
  font-size: 16px;
  color: #333;
  margin-bottom: 16px;
}

.kana-display {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.kana-large {
  font-size: 80px;
  font-weight: bold;
  color: white;
}

.options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  margin-bottom: 24px;
}

.btn-option {
  padding: 16px;
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.btn-option:hover:not(:disabled) {
  border-color: #667eea;
  background: #f5f5ff;
  transform: translateY(-2px);
}

.btn-option:disabled {
  cursor: not-allowed;
}

.btn-option.selected {
  border-color: #667eea;
  background: #e8eeff;
}

.btn-option.correct {
  border-color: #4caf50;
  background: #e8f5e9;
}

.btn-option.incorrect {
  border-color: #f44336;
  background: #ffebee;
}

.option-char {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.option-romaji {
  font-size: 12px;
  color: #999;
}

.feedback {
  text-align: center;
  padding: 16px;
  border-radius: 6px;
  margin-bottom: 16px;
  font-weight: 600;
}

.feedback-correct {
  background: #e8f5e9;
  color: #2e7d32;
}

.feedback-incorrect {
  background: #ffebee;
  color: #c62828;
}

.quiz-actions {
  display: flex;
  gap: 12px;
}

.btn-next,
.btn-finish {
  flex: 1;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-next:hover,
.btn-finish:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.quiz-result {
  text-align: center;
}

.quiz-result h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 24px;
}

.score-display {
  margin-bottom: 32px;
}

.score-number {
  font-size: 64px;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 8px;
}

.score-message {
  font-size: 18px;
  color: #666;
}

.result-stats {
  background: #f5f5f5;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 24px;
}

.result-stats p {
  margin: 8px 0;
  font-size: 14px;
  color: #666;
}

.result-actions {
  display: flex;
  gap: 12px;
}

.btn-retry,
.btn-back {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  font-size: 14px;
}

.btn-retry {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-retry:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-back {
  background: #f0f0f0;
  color: #333;
}

.btn-back:hover {
  background: #e0e0e0;
}
</style>
