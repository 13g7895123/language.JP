<template>
  <div class="dialogue-list-page">
    <header class="page-header">
      <h1>📖 短篇對話</h1>
      <p class="subtitle">透過情境對話學習實用日語</p>
    </header>

    <!-- 篩選器 -->
    <div class="filters">
      <div class="filter-group">
        <label>情境</label>
        <select v-model="selectedSituation">
          <option value="">全部</option>
          <option v-for="sit in situations" :key="sit" :value="sit">
            {{ sit }}
          </option>
        </select>
      </div>

      <div class="filter-group">
        <label>難度</label>
        <select v-model="selectedDifficulty">
          <option value="">全部</option>
          <option value="beginner">初級</option>
          <option value="elementary">初等</option>
          <option value="intermediate">中級</option>
          <option value="advanced">高級</option>
        </select>
      </div>

      <div class="filter-group search">
        <label>搜尋</label>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="搜尋對話..."
        />
      </div>
    </div>

    <!-- 對話列表 -->
    <div v-if="isLoading" class="loading">
      <LoadingSpinner />
      <p>載入中...</p>
    </div>

    <div v-else-if="filteredDialogues.length === 0" class="empty-state">
      <p>😅 沒有找到符合條件的對話</p>
    </div>

    <div v-else class="dialogue-grid">
      <NuxtLink 
        v-for="dialogue in filteredDialogues" 
        :key="dialogue.id"
        :to="`/dialogue/${dialogue.id}`"
        class="dialogue-preview-card"
      >
        <div class="card-icon">
          {{ getSituationIcon(dialogue.situation) }}
        </div>
        <div class="card-content">
          <h3>{{ dialogue.title }}</h3>
          <p class="context">{{ dialogue.context }}</p>
          <div class="card-meta">
            <span class="situation-tag">{{ dialogue.situation }}</span>
            <span class="difficulty-tag" :class="dialogue.difficulty">
              {{ getDifficultyLabel(dialogue.difficulty) }}
            </span>
            <span class="line-count">{{ dialogue.lines.length }} 句</span>
          </div>
        </div>
        <div class="card-arrow">→</div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useDialogues } from '~/composables/useDialogues'
import LoadingSpinner from '~/components/common/LoadingSpinner.vue'

definePageMeta({
  layout: 'default'
})

const { dialogues, isLoading, getSituations } = useDialogues()

const selectedSituation = ref('')
const selectedDifficulty = ref('')
const searchQuery = ref('')

const situations = computed(() => getSituations())

const filteredDialogues = computed(() => {
  let result = dialogues.value

  if (selectedSituation.value) {
    result = result.filter(d => d.situation === selectedSituation.value)
  }

  if (selectedDifficulty.value) {
    result = result.filter(d => d.difficulty === selectedDifficulty.value)
  }

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.context.toLowerCase().includes(q)
    )
  }

  return result
})

const getSituationIcon = (situation) => {
  const icons = {
    '日常會話': '💬',
    '初次見面': '🤝',
    '餐廳': '🍽️',
    '街上': '🚶',
    '便利商店': '🏪',
    '車站': '🚃',
    '購物': '🛍️',
    '工作': '💼'
  }
  return icons[situation] || '📖'
}

const getDifficultyLabel = (difficulty) => {
  const labels = {
    beginner: '初級',
    elementary: '初等',
    intermediate: '中級',
    advanced: '高級'
  }
  return labels[difficulty] || difficulty
}
</script>

<style scoped>
.dialogue-list-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 32px;
}

.page-header h1 {
  font-size: 32px;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: #666;
  font-size: 16px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 12px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.filter-group label {
  font-size: 12px;
  font-weight: 600;
  color: #666;
}

.filter-group select,
.filter-group input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  min-width: 140px;
}

.filter-group.search {
  flex: 1;
  min-width: 200px;
}

.filter-group.search input {
  width: 100%;
}

.loading {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 18px;
}

.dialogue-grid {
  display: grid;
  gap: 16px;
}

.dialogue-preview-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s, box-shadow 0.2s;
}

.dialogue-preview-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.card-icon {
  font-size: 36px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 12px;
}

.card-content {
  flex: 1;
}

.card-content h3 {
  margin: 0 0 6px 0;
  font-size: 18px;
  color: #333;
}

.context {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #666;
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.situation-tag {
  padding: 4px 10px;
  background: #e8f5e9;
  color: #2e7d32;
  border-radius: 12px;
  font-size: 12px;
}

.difficulty-tag {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
}

.difficulty-tag.beginner {
  background: #e3f2fd;
  color: #1565c0;
}

.difficulty-tag.elementary {
  background: #e8f5e9;
  color: #2e7d32;
}

.difficulty-tag.intermediate {
  background: #fff3e0;
  color: #ef6c00;
}

.difficulty-tag.advanced {
  background: #fce4ec;
  color: #c2185b;
}

.line-count {
  padding: 4px 10px;
  background: #f5f5f5;
  color: #666;
  border-radius: 12px;
  font-size: 12px;
}

.card-arrow {
  font-size: 20px;
  color: #ccc;
  transition: transform 0.2s;
}

.dialogue-preview-card:hover .card-arrow {
  transform: translateX(4px);
  color: #11998e;
}

@media (max-width: 600px) {
  .filters {
    flex-direction: column;
  }

  .dialogue-preview-card {
    flex-wrap: wrap;
  }

  .card-icon {
    width: 48px;
    height: 48px;
    font-size: 28px;
  }
}
</style>
