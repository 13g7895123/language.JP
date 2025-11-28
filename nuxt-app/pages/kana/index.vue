<template>
  <div class="kana-index">
    <AppHeader />

    <div class="kana-content">
      <div class="kana-hero">
        <h1>50音課程</h1>
        <p class="subtitle">日語的基礎 - 平假名 (ひらがな) 和片假名 (カタカナ)</p>
      </div>

      <div class="progress-section">
        <h2>您的進度</h2>
        <div class="progress-grid">
          <div class="progress-card">
            <div class="progress-icon">あ</div>
            <div class="progress-info">
              <div class="progress-label">平假名掌握度</div>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: `${hiraganaPercent}%` }"></div>
              </div>
              <div class="progress-text">{{ hiraganaProgress.learned }} / {{ hiraganaProgress.total }}</div>
            </div>
          </div>

          <div class="progress-card">
            <div class="progress-icon">ア</div>
            <div class="progress-info">
              <div class="progress-label">片假名掌握度</div>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: `${katakanaPercent}%` }"></div>
              </div>
              <div class="progress-text">{{ katakanaProgress.learned }} / {{ katakanaProgress.total }}</div>
            </div>
          </div>

          <div class="progress-card">
            <div class="progress-icon">🎯</div>
            <div class="progress-info">
              <div class="progress-label">總體完成度</div>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: `${overallPercent}%` }"></div>
              </div>
              <div class="progress-text">{{ overallPercent }}%</div>
            </div>
          </div>
        </div>
      </div>

      <div class="course-section">
        <h2>學習 50 音</h2>
        <div class="course-grid">
          <div class="course-card">
            <div class="card-icon">あ</div>
            <h3>平假名 (ひらがな)</h3>
            <p>日常書寫和文學作品中使用的基礎文字系統</p>
            <NuxtLink to="/kana/practice?type=hiragana" class="btn-start">
              開始學習
            </NuxtLink>
          </div>

          <div class="course-card">
            <div class="card-icon">ア</div>
            <h3>片假名 (カタカナ)</h3>
            <p>用於外來語和特殊詞彙的文字系統</p>
            <NuxtLink to="/kana/practice?type=katakana" class="btn-start">
              開始學習
            </NuxtLink>
          </div>
        </div>
      </div>

      <div v-if="isKanaComplete" class="completion-banner">
        <div class="banner-content">
          <span class="banner-icon">🎉</span>
          <div class="banner-text">
            <h3>恭喜！50音課程已完成</h3>
            <p>您已掌握所有平假名和片假名。繼續練習對話句子和文法。</p>
          </div>
          <NuxtLink to="/" class="btn-back">返回首頁</NuxtLink>
        </div>
      </div>

      <div class="tips-section">
        <h2>學習建議</h2>
        <div class="tips-list">
          <div class="tip">
            <span class="tip-icon">📖</span>
            <div>
              <h4>每天 15 分鐘</h4>
              <p>建議每天學習 7 個新的 50 音字符，約 15 分鐘</p>
            </div>
          </div>
          <div class="tip">
            <span class="tip-icon">✏️</span>
            <div>
              <h4>手寫練習</h4>
              <p>觀看筆順動畫後，用紙筆練習書寫每個字符</p>
            </div>
          </div>
          <div class="tip">
            <span class="tip-icon">🎯</span>
            <div>
              <h4>定期測驗</h4>
              <p>定期進行測驗檢驗學習成果，達到 70% 以上即為掌握</p>
            </div>
          </div>
          <div class="tip">
            <span class="tip-icon">🔄</span>
            <div>
              <h4>定期複習</h4>
              <p>使用複習功能定期複習，鞏固記憶</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useKana } from '~/composables/useKana'
import AppHeader from '~/components/common/AppHeader.vue'
import AppFooter from '~/components/common/AppFooter.vue'

definePageMeta({
  layout: 'default'
})

const { getProgress, isKanaCourseComplete } = useKana()

const progress = computed(() => getProgress())

const hiraganaProgress = computed(() => ({
  learned: progress.value.hiraganaLearned,
  total: progress.value.totalKana
}))

const katakanaProgress = computed(() => ({
  learned: progress.value.katakanaLearned,
  total: progress.value.totalKana
}))

const hiraganaPercent = computed(() => {
  return Math.round((hiraganaProgress.value.learned / hiraganaProgress.value.total) * 100)
})

const katakanaPercent = computed(() => {
  return Math.round((katakanaProgress.value.learned / katakanaProgress.value.total) * 100)
})

const overallPercent = computed(() => progress.value.completionRate)

const isKanaComplete = computed(() => isKanaCourseComplete())
</script>

<style scoped>
.kana-index {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.kana-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 40px 20px;
}

.kana-hero {
  text-align: center;
  margin-bottom: 40px;
}

.kana-hero h1 {
  font-size: 36px;
  color: #333;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 16px;
  color: #999;
}

.progress-section {
  margin-bottom: 40px;
}

.progress-section h2 {
  font-size: 20px;
  color: #333;
  margin-bottom: 16px;
}

.progress-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.progress-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 16px;
}

.progress-icon {
  font-size: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 60px;
}

.progress-info {
  flex: 1;
}

.progress-label {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
  font-weight: 600;
}

.progress-bar {
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s;
}

.progress-text {
  font-size: 12px;
  color: #999;
}

.course-section {
  margin-bottom: 40px;
}

.course-section h2 {
  font-size: 20px;
  color: #333;
  margin-bottom: 16px;
}

.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.course-card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  text-align: center;
}

.course-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.card-icon {
  font-size: 64px;
  margin-bottom: 12px;
  display: block;
}

.course-card h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 8px;
}

.course-card p {
  font-size: 14px;
  color: #666;
  margin-bottom: 16px;
  line-height: 1.6;
}

.btn-start {
  display: inline-block;
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-start:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.completion-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 40px;
  color: white;
}

.banner-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.banner-icon {
  font-size: 48px;
}

.banner-text {
  flex: 1;
}

.banner-text h3 {
  margin: 0 0 4px 0;
  font-size: 18px;
}

.banner-text p {
  margin: 0;
  font-size: 14px;
  opacity: 0.9;
}

.btn-back {
  padding: 8px 16px;
  background: white;
  color: #667eea;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  font-size: 13px;
  transition: all 0.3s;
}

.btn-back:hover {
  transform: scale(1.05);
}

.tips-section {
  background: #f9f9f9;
  border-radius: 8px;
  padding: 24px;
}

.tips-section h2 {
  font-size: 20px;
  color: #333;
  margin-bottom: 16px;
}

.tips-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.tip {
  display: flex;
  gap: 12px;
}

.tip-icon {
  font-size: 28px;
  min-width: 32px;
}

.tip h4 {
  font-size: 14px;
  color: #333;
  margin: 0 0 4px 0;
}

.tip p {
  font-size: 13px;
  color: #666;
  margin: 0;
  line-height: 1.6;
}
</style>
