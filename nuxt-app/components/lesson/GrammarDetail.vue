<template>
  <div v-if="grammar" class="grammar-detail">
    <div class="grammar-header">
      <h4>{{ grammar.pattern }}</h4>
    </div>

    <div class="grammar-body">
      <div class="explanation-section">
        <p class="explanation-label">說明:</p>
        <p class="explanation-text">{{ grammar.explanation }}</p>
      </div>

      <div class="example-section">
        <p class="section-label">例句:</p>
        <div class="example">
          <div class="example-japanese">{{ grammar.example }}</div>
          <div class="example-meaning">{{ grammar.exampleMeaning }}</div>
        </div>
      </div>

      <div v-if="grammar.relatedSentences && grammar.relatedSentences.length > 0" class="related-section">
        <p class="section-label">相關句子:</p>
        <div class="related-list">
          <span v-for="sentenceId in grammar.relatedSentences" :key="sentenceId" class="related-item">
            {{ sentenceId }}
          </span>
        </div>
      </div>

      <div class="level-badge" :class="grammar.level">
        {{ getLevelLabel(grammar.level) }}
      </div>
    </div>
  </div>
  <div v-else class="grammar-empty">
    <p>未選擇文法規則</p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  grammar: {
    type: Object,
    default: null
  }
})

const getLevelLabel = (level) => {
  const labels = {
    beginner: '初級',
    elementary: '初等',
    intermediate: '中級',
    advanced: '高級'
  }
  return labels[level] || level
}
</script>

<style scoped>
.grammar-detail {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.grammar-empty {
  padding: 40px 20px;
  text-align: center;
  color: #999;
  background: white;
  border-radius: 8px;
}

.grammar-header {
  background: #f5f5f5;
  padding: 16px;
  border-bottom: 2px solid #667eea;
}

.grammar-header h4 {
  margin: 0;
  color: #333;
  font-size: 18px;
}

.grammar-body {
  padding: 20px;
}

.explanation-section {
  margin-bottom: 20px;
}

.explanation-label,
.section-label {
  font-weight: 600;
  color: #333;
  font-size: 12px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.explanation-text {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.example-section {
  margin-bottom: 20px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 4px;
}

.example {
  border-left: 3px solid #667eea;
  padding-left: 12px;
}

.example-japanese {
  font-size: 16px;
  color: #333;
  margin-bottom: 4px;
  font-family: 'Hiragino Sans', 'Yu Gothic', sans-serif;
}

.example-meaning {
  font-size: 12px;
  color: #888;
  font-style: italic;
}

.related-section {
  margin-bottom: 16px;
  padding: 12px;
  background: #f5f7ff;
  border-radius: 4px;
}

.related-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.related-item {
  display: inline-block;
  padding: 4px 8px;
  background: #667eea;
  color: white;
  border-radius: 3px;
  font-size: 12px;
  font-weight: 500;
}

.level-badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

.level-badge.beginner {
  background: #d4edda;
  color: #155724;
}

.level-badge.intermediate {
  background: #fff3cd;
  color: #856404;
}

.level-badge.advanced {
  background: #f8d7da;
  color: #721c24;
}
</style>
