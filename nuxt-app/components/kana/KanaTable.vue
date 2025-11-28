<template>
  <div class="kana-table">
    <div class="table-header">
      <h3>{{ typeLabel }}表</h3>
      <div class="table-controls">
        <button 
          v-for="tab in ['all', 'beginner', 'intermediate', 'advanced']"
          :key="tab"
          :class="['btn-tab', { active: activeTab === tab }]"
          @click="activeTab = tab"
        >
          {{ tabLabel(tab) }}
        </button>
      </div>
    </div>

    <div class="table-grid">
      <div 
        v-for="kana in filteredKana" 
        :key="kana.id"
        :class="['table-cell', { completed: isCompleted(kana.id) }]"
        @click="selectKana(kana)"
      >
        <div class="kana-char">{{ kana.character }}</div>
        <div class="kana-romaji">{{ kana.romaji }}</div>
        <div v-if="isCompleted(kana.id)" class="completion-badge">✓</div>
      </div>
    </div>

    <div v-if="selectedKana" class="kana-detail">
      <h4>{{ selectedKana.character }} - {{ selectedKana.romaji }}</h4>
      <p><strong>發音:</strong> {{ selectedKana.pronunciation }}</p>
      <p><strong>筆劃數:</strong> {{ selectedKana.strokeCount }}</p>
      <p><strong>例詞:</strong> {{ selectedKana.example }}</p>
      <p><strong>助記法:</strong> {{ selectedKana.mnemonic }}</p>
      <button class="btn-close" @click="selectedKana = null">關閉</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useKana } from '~/composables/useKana'

const props = defineProps({
  type: {
    type: String,
    default: 'hiragana',
    validator: (value) => ['hiragana', 'katakana'].includes(value)
  }
})

const { 
  getHiragana, 
  getKatakana, 
  filterHiraganaByDifficulty, 
  filterKatakanaByDifficulty,
  getQuizHistory 
} = useKana()

const activeTab = ref('all')
const selectedKana = ref(null)

const typeLabel = computed(() => props.type === 'hiragana' ? '平假名' : '片假名')

const allKana = computed(() => {
  return props.type === 'hiragana' ? getHiragana() : getKatakana()
})

const filteredKana = computed(() => {
  if (activeTab.value === 'all') {
    return allKana.value
  }
  
  if (props.type === 'hiragana') {
    return filterHiraganaByDifficulty(activeTab.value)
  } else {
    return filterKatakanaByDifficulty(activeTab.value)
  }
})

const tabLabel = (tab) => {
  const labels = {
    all: '全部',
    beginner: '初級',
    intermediate: '中級',
    advanced: '高級'
  }
  return labels[tab] || tab
}

const isCompleted = (kanaId) => {
  const history = getQuizHistory(props.type, kanaId)
  return history && history.score >= 70
}

const selectKana = (kana) => {
  selectedKana.value = kana
}
</script>

<style scoped>
.kana-table {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.table-header {
  margin-bottom: 24px;
}

.table-header h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 12px;
}

.table-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-tab {
  padding: 8px 16px;
  background: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-tab:hover {
  background: #e0e0e0;
}

.btn-tab.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.table-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 12px;
  margin-bottom: 24px;
}

.table-cell {
  aspect-ratio: 1;
  background: #f9f9f9;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}

.table-cell:hover {
  border-color: #667eea;
  background: #f5f5ff;
  transform: translateY(-2px);
}

.table-cell.completed {
  background: #e8f5e9;
  border-color: #4caf50;
}

.kana-char {
  font-size: 36px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.kana-romaji {
  font-size: 12px;
  color: #999;
}

.completion-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #4caf50;
  color: white;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.kana-detail {
  background: #f9f9f9;
  border-left: 4px solid #667eea;
  padding: 16px;
  border-radius: 4px;
}

.kana-detail h4 {
  font-size: 18px;
  color: #333;
  margin-bottom: 12px;
}

.kana-detail p {
  font-size: 14px;
  color: #666;
  margin: 8px 0;
  line-height: 1.6;
}

.btn-close {
  margin-top: 12px;
  padding: 8px 16px;
  background: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: background 0.3s;
}

.btn-close:hover {
  background: #e0e0e0;
}
</style>
