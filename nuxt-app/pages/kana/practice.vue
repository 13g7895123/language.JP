<template>
  <div class="kana-practice">
    <AppHeader />

    <div class="practice-content">
      <div class="practice-header">
        <div class="header-left">
          <h1>50音練習</h1>
          <p class="subtitle">選擇學習類型開始練習</p>
        </div>
        <NuxtLink to="/kana" class="btn-back">
          ← 返回
        </NuxtLink>
      </div>

      <div class="practice-tabs">
        <button 
          :class="['tab-button', { active: activeTab === 'hiragana' }]"
          @click="activeTab = 'hiragana'"
        >
          平假名 (ひらがな)
        </button>
        <button 
          :class="['tab-button', { active: activeTab === 'katakana' }]"
          @click="activeTab = 'katakana'"
        >
          片假名 (カタカナ)
        </button>
      </div>

      <div class="practice-main">
        <div class="left-panel">
          <KanaTable :type="activeTab" @select="selectKana" />
        </div>

        <div class="right-panel">
          <div v-if="selectedKana" class="kana-details">
            <div class="details-header">
              <h3>詳細信息</h3>
              <button class="btn-close-details" @click="selectedKana = null">✕</button>
            </div>

            <div class="details-content">
              <KanaCard :kana="selectedKana" :type="activeTab" @quiz="startQuiz" />
            </div>

            <div class="details-divider"></div>

            <div class="animation-section">
              <h4>筆順學習</h4>
              <StrokeAnimation :kana="selectedKana" />
            </div>
          </div>

          <div v-else class="empty-state">
            <div class="empty-icon">👈</div>
            <p>從左側表格中選擇一個字符查看詳細信息</p>
          </div>
        </div>
      </div>

      <div v-if="showQuiz" class="quiz-modal-overlay" @click.self="closeQuiz">
        <div class="quiz-modal">
          <button class="modal-close" @click="closeQuiz">✕</button>
          <KanaQuiz :type="activeTab" @close="closeQuiz" @complete="onQuizComplete" />
        </div>
      </div>

      <div class="quick-quiz-section">
        <h2>快速測驗</h2>
        <div class="quiz-buttons">
          <button class="btn-quick-quiz" @click="startQuickQuiz(5)">
            快速測驗 (5 題)
          </button>
          <button class="btn-quick-quiz" @click="startQuickQuiz(10)">
            標準測驗 (10 題)
          </button>
          <button class="btn-quick-quiz" @click="startQuickQuiz(20)">
            完整測驗 (20 題)
          </button>
        </div>
      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useKana } from '~/composables/useKana'
import KanaTable from '~/components/kana/KanaTable.vue'
import KanaCard from '~/components/kana/KanaCard.vue'
import StrokeAnimation from '~/components/kana/StrokeAnimation.vue'
import KanaQuiz from '~/components/kana/KanaQuiz.vue'
import AppHeader from '~/components/common/AppHeader.vue'
import AppFooter from '~/components/common/AppFooter.vue'

definePageMeta({
  layout: 'default'
})

const route = useRoute()
const { getHiragana, getKatakana } = useKana()

const activeTab = ref(route.query.type === 'katakana' ? 'katakana' : 'hiragana')
const selectedKana = ref(null)
const showQuiz = ref(false)
const quizQuantity = ref(10)

const selectKana = (kana) => {
  selectedKana.value = kana
}

const startQuiz = () => {
  showQuiz.value = true
  quizQuantity.value = 10
}

const startQuickQuiz = (quantity) => {
  quizQuantity.value = quantity
  showQuiz.value = true
}

const closeQuiz = () => {
  showQuiz.value = false
}

const onQuizComplete = (result) => {
  closeQuiz()
  // 可以添加完成通知或統計更新邏輯
}
</script>

<style scoped>
.kana-practice {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.practice-content {
  flex: 1;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  padding: 40px 20px;
}

.practice-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.header-left h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 4px;
}

.subtitle {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.btn-back {
  padding: 10px 20px;
  background: #f0f0f0;
  color: #333;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  font-weight: 600;
  transition: background 0.3s;
}

.btn-back:hover {
  background: #e0e0e0;
}

.practice-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  border-bottom: 2px solid #e0e0e0;
}

.tab-button {
  padding: 12px 20px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  color: #999;
  border-bottom: 3px solid transparent;
  transition: all 0.3s;
  font-weight: 600;
}

.tab-button:hover {
  color: #333;
}

.tab-button.active {
  color: #667eea;
  border-bottom-color: #667eea;
}

.practice-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 40px;
}

@media (max-width: 1200px) {
  .practice-main {
    grid-template-columns: 1fr;
  }
}

.left-panel {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
}

.right-panel {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  height: fit-content;
  position: sticky;
  top: 20px;
}

.kana-details {
  display: flex;
  flex-direction: column;
}

.details-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 12px;
}

.details-header h3 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.btn-close-details {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #999;
  transition: color 0.3s;
}

.btn-close-details:hover {
  color: #333;
}

.details-content {
  margin-bottom: 16px;
}

.details-divider {
  height: 1px;
  background: #e0e0e0;
  margin: 16px 0;
}

.animation-section h4 {
  font-size: 16px;
  color: #333;
  margin: 0 0 12px 0;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 12px;
}

.empty-state p {
  margin: 0;
  font-size: 14px;
}

.quiz-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.quiz-modal {
  background: white;
  border-radius: 8px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  z-index: 101;
}

.quick-quiz-section {
  background: #f9f9f9;
  border-radius: 8px;
  padding: 24px;
}

.quick-quiz-section h2 {
  font-size: 18px;
  color: #333;
  margin-bottom: 16px;
}

.quiz-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-quick-quiz {
  padding: 12px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  font-size: 14px;
}

.btn-quick-quiz:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}
</style>
