<template>
  <div class="sentence-card">
    <div class="card-header">
      <h3>對話句子</h3>
      <div class="header-controls">
        <button 
          class="toggle-furigana"
          @click="showFurigana = !showFurigana"
          :title="showFurigana ? '隱藏振假名' : '顯示振假名'"
        >
          {{ showFurigana ? 'あ' : '漢' }}
        </button>
        <span v-if="sentence" class="difficulty-badge" :class="sentence.difficulty">
          {{ getDifficultyLabel(sentence.difficulty) }}
        </span>
      </div>
    </div>

    <div v-if="sentence" class="card-body">
      <div class="sentence-japanese">
        <RubyText 
          :segments="sentence.segments" 
          :text="sentence.japanese"
          :show-furigana="showFurigana"
        />
      </div>

      <div class="sentence-romaji">
        {{ sentence.romaji }}
      </div>

      <div class="sentence-english">
        {{ sentence.english }}
      </div>

      <div class="sentence-audio">
        <AudioPlayer :src="sentence.audioUrl" />
      </div>

      <div class="sentence-meta">
        <span class="meta-item">
          <strong>詞彙數:</strong> {{ sentence.wordsCount }}
        </span>
        <span class="meta-item">
          <strong>文法點:</strong> {{ grammarCount }}
        </span>
      </div>

      <div class="sentence-tags">
        <span v-for="tag in sentence.contextTags" :key="tag" class="tag">
          {{ tag }}
        </span>
      </div>

      <!-- 相關對話連結 -->
      <div v-if="sentence.relatedDialogue" class="related-dialogue">
        <NuxtLink :to="`/dialogue/${sentence.relatedDialogue}`" class="dialogue-link">
          📖 查看相關對話練習
        </NuxtLink>
      </div>
    </div>

    <div v-else class="card-empty">
      <p>未選擇句子</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AudioPlayer from '~/components/common/AudioPlayer.vue'
import RubyText from '~/components/common/RubyText.vue'

const props = defineProps({
  sentence: {
    type: Object,
    default: null
  }
})

const showFurigana = ref(true)

const grammarCount = computed(() => {
  if (!props.sentence || !Array.isArray(props.sentence.grammarPoints)) {
    return 0
  }
  return props.sentence.grammarPoints.length
})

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
.sentence-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
}

.difficulty-badge {
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.card-body {
  padding: 24px;
}

.card-empty {
  padding: 40px 20px;
  text-align: center;
  color: #999;
}

.sentence-japanese {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin-bottom: 12px;
  line-height: 1.6;
  font-family: 'Hiragino Sans', 'Yu Gothic', sans-serif;
}

.sentence-romaji {
  font-size: 16px;
  color: #666;
  margin-bottom: 12px;
  font-style: italic;
}

.sentence-english {
  font-size: 14px;
  color: #888;
  margin-bottom: 20px;
  font-weight: 500;
}

.sentence-audio {
  margin-bottom: 20px;
}

.sentence-meta {
  display: flex;
  gap: 20px;
  padding: 12px 0;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
  margin-bottom: 16px;
}

.meta-item {
  font-size: 12px;
  color: #666;
}

.meta-item strong {
  color: #333;
}

.sentence-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  display: inline-block;
  padding: 4px 10px;
  background: #f0f0f0;
  border-radius: 20px;
  font-size: 12px;
  color: #666;
  border: 1px solid #ddd;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toggle-furigana {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: background 0.2s;
}

.toggle-furigana:hover {
  background: rgba(255, 255, 255, 0.3);
}

.related-dialogue {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed #ddd;
}

.dialogue-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-size: 14px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.dialogue-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(17, 153, 142, 0.3);
}
</style>
