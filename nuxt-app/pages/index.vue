<template>
  <div class="home-container">
    <div class="hero">
      <h1>日語沉浸式學習平台</h1>
      <p class="subtitle">透過對話句子、50音和複習，掌握日文的最佳工具</p>
    </div>

    <div class="feature-grid">
      <div class="feature-card">
        <div class="feature-icon">📚</div>
        <h3>對話句子學習</h3>
        <p>從實用的對話句子開始，學習「句子→文法→單字」的完整流程</p>
        <NuxtLink to="/lesson/s001" class="btn-feature">開始學習</NuxtLink>
      </div>

      <div class="feature-card dialogue-card">
        <div class="feature-icon">💬</div>
        <h3>短篇對話</h3>
        <p>透過情境對話學習實用日語，包含振假名和學習重點</p>
        <NuxtLink to="/dialogue" class="btn-feature">查看對話</NuxtLink>
      </div>

      <div class="feature-card">
        <div class="feature-icon">ア</div>
        <h3>50音課程</h3>
        <p>完整的平假名和片假名學習，包括筆順動畫和互動測驗</p>
        <NuxtLink to="/kana" class="btn-feature">開始課程</NuxtLink>
      </div>

      <div class="feature-card">
        <div class="feature-icon">🔄</div>
        <h3>複習系統</h3>
        <p>使用遺忘曲線算法，幫助您高效地複習和掌握內容</p>
        <NuxtLink to="/review" class="btn-feature">開始複習</NuxtLink>
      </div>

      <div class="feature-card">
        <div class="feature-icon">🌍</div>
        <h3>文化情境</h3>
        <p>瞭解日本文化背景，更深入地理解日語的使用語境</p>
        <NuxtLink to="/scenarios" class="btn-feature">探索文化</NuxtLink>
      </div>
    </div>

    <div class="quick-stats" v-if="authStore.isAuthenticated">
      <h2>您的學習進度</h2>
      <div class="stats-row">
        <div class="stat">
          <span class="stat-value">{{ statistics.lessonsProgress }}%</span>
          <span class="stat-label">課程完成度</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ statistics.kanaProgress }}%</span>
          <span class="stat-label">50音進度</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ statistics.reviewCount }}</span>
          <span class="stat-label">複習次數</span>
        </div>
      </div>
    </div>

    <div class="cta-section" v-if="!authStore.isAuthenticated">
      <h2>準備好開始學習了嗎？</h2>
      <p>建立帳號以追蹤您的學習進度</p>
      <NuxtLink to="/auth/register" class="btn-primary-large">立即註冊</NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useUserStore } from '~/stores/user'

definePageMeta({
  layout: 'default'
})

const authStore = useAuthStore()
const userStore = useUserStore()

const statistics = computed(() => {
  return userStore.getStatistics()
})
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.hero {
  text-align: center;
  margin-bottom: 60px;
}

h1 {
  font-size: 40px;
  color: #333;
  margin-bottom: 12px;
}

.subtitle {
  font-size: 18px;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 60px;
}

.feature-card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.feature-card h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 12px;
}

.feature-card p {
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
  line-height: 1.6;
}

.btn-feature {
  display: inline-block;
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.2s;
}

.btn-feature:hover {
  transform: scale(1.05);
}

.quick-stats {
  background: white;
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 60px;
}

.quick-stats h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 30px;
  text-align: center;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 30px;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.stat-value {
  font-size: 36px;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 12px;
  color: #999;
  text-transform: uppercase;
}

.cta-section {
  text-align: center;
  padding: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: white;
}

.cta-section h2 {
  font-size: 28px;
  margin-bottom: 12px;
}

.cta-section p {
  font-size: 16px;
  margin-bottom: 24px;
  opacity: 0.9;
}

.btn-primary-large {
  display: inline-block;
  padding: 14px 40px;
  background: white;
  color: #667eea;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  font-size: 16px;
  transition: transform 0.2s;
}

.btn-primary-large:hover {
  transform: scale(1.05);
}
</style>
