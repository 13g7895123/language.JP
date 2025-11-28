<template>
  <div class="dialogue-card">
    <div class="card-header">
      <h3>{{ dialogue.title || '短篇對話' }}</h3>
      <div class="header-controls">
        <button 
          class="toggle-furigana"
          @click="showFurigana = !showFurigana"
          :title="showFurigana ? '隱藏振假名' : '顯示振假名'"
        >
          {{ showFurigana ? 'あ' : '漢' }}
        </button>
        <span v-if="dialogue.situation" class="situation-badge">
          {{ dialogue.situation }}
        </span>
      </div>
    </div>

    <div class="card-body">
      <!-- 情境描述 -->
      <div v-if="dialogue.context" class="dialogue-context">
        <span class="context-icon">📍</span>
        {{ dialogue.context }}
      </div>

      <!-- 對話內容 -->
      <div class="dialogue-lines">
        <div 
          v-for="(line, index) in dialogue.lines" 
          :key="index"
          class="dialogue-line"
          :class="{ 'speaker-a': line.speaker === 'A', 'speaker-b': line.speaker === 'B' }"
        >
          <div class="speaker-avatar">
            <span class="avatar-icon">{{ getSpeakerIcon(line.speaker) }}</span>
            <span class="speaker-name">{{ line.speakerName || line.speaker }}</span>
          </div>
          
          <div class="line-content">
            <div class="line-japanese">
              <RubyText 
                :segments="line.segments" 
                :text="line.japanese"
                :reading="line.reading"
                :show-furigana="showFurigana"
              />
            </div>
            
            <div class="line-romaji">
              {{ line.romaji }}
            </div>
            
            <div class="line-translation">
              {{ line.translation }}
            </div>

            <!-- 這句話的重點單字/文法 -->
            <div v-if="line.highlights && line.highlights.length" class="line-highlights">
              <span 
                v-for="(highlight, hIndex) in line.highlights" 
                :key="hIndex"
                class="highlight-chip"
                :class="highlight.type"
                @click="$emit('highlight-click', highlight)"
              >
                {{ highlight.text }}
                <span class="highlight-meaning">{{ highlight.meaning }}</span>
              </span>
            </div>
          </div>

          <!-- 單句播放按鈕 -->
          <button 
            v-if="line.audioUrl"
            class="play-line-btn"
            @click="playAudio(line.audioUrl)"
            title="播放此句"
          >
            🔊
          </button>
        </div>
      </div>

      <!-- 整段對話播放 -->
      <div v-if="dialogue.audioUrl" class="dialogue-audio">
        <AudioPlayer :src="dialogue.audioUrl" />
        <span class="audio-label">播放完整對話</span>
      </div>

      <!-- 學習重點 -->
      <div v-if="dialogue.learningPoints && dialogue.learningPoints.length" class="learning-points">
        <h4>📚 學習重點</h4>
        <ul>
          <li v-for="(point, index) in dialogue.learningPoints" :key="index">
            <strong>{{ point.title }}:</strong> {{ point.explanation }}
          </li>
        </ul>
      </div>

      <!-- 文化小知識 -->
      <div v-if="dialogue.culturalNote" class="cultural-note">
        <h4>🎌 文化小知識</h4>
        <p>{{ dialogue.culturalNote }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import RubyText from '~/components/common/RubyText.vue'
import AudioPlayer from '~/components/common/AudioPlayer.vue'

const props = defineProps({
  dialogue: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['highlight-click'])

const showFurigana = ref(true)

const getSpeakerIcon = (speaker) => {
  const icons = {
    'A': '👤',
    'B': '👥',
    '店員': '🧑‍💼',
    '客人': '🙋',
    '先生': '👨‍🏫',
    '學生': '👨‍🎓',
    '朋友A': '👦',
    '朋友B': '👧'
  }
  return icons[speaker] || '💬'
}

const playAudio = (url) => {
  const audio = new Audio(url)
  audio.play().catch(err => {
    console.error('[DialogueCard] 播放失敗:', err)
  })
}
</script>

<style scoped>
.dialogue-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin: 16px 0;
}

.card-header {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  color: white;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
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

.situation-badge {
  background: rgba(255, 255, 255, 0.2);
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
}

.card-body {
  padding: 20px;
}

.dialogue-context {
  background: #f8f9fa;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  color: #666;
  font-size: 14px;
}

.context-icon {
  margin-right: 8px;
}

.dialogue-lines {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dialogue-line {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border-radius: 12px;
  position: relative;
}

.speaker-a {
  background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%);
}

.speaker-b {
  background: linear-gradient(135deg, #e3f2fd 0%, #e8eaf6 100%);
}

.speaker-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 60px;
}

.avatar-icon {
  font-size: 28px;
  margin-bottom: 4px;
}

.speaker-name {
  font-size: 11px;
  color: #666;
  text-align: center;
}

.line-content {
  flex: 1;
}

.line-japanese {
  font-size: 20px;
  color: #333;
  margin-bottom: 6px;
  line-height: 2;
}

.line-romaji {
  font-size: 13px;
  color: #888;
  font-style: italic;
  margin-bottom: 4px;
}

.line-translation {
  font-size: 14px;
  color: #555;
}

.line-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.highlight-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 16px;
  font-size: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.highlight-chip:hover {
  transform: scale(1.05);
}

.highlight-chip.vocab {
  background: #fff3e0;
  color: #e65100;
}

.highlight-chip.grammar {
  background: #e8eaf6;
  color: #3f51b5;
}

.highlight-meaning {
  opacity: 0.7;
  font-size: 11px;
}

.play-line-btn {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s;
  padding: 4px;
}

.play-line-btn:hover {
  opacity: 1;
}

.dialogue-audio {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}

.audio-label {
  font-size: 13px;
  color: #666;
}

.learning-points {
  margin-top: 20px;
  padding: 16px;
  background: #fffde7;
  border-radius: 8px;
}

.learning-points h4 {
  margin: 0 0 12px 0;
  font-size: 15px;
  color: #f57f17;
}

.learning-points ul {
  margin: 0;
  padding-left: 20px;
}

.learning-points li {
  margin-bottom: 8px;
  font-size: 14px;
  color: #555;
}

.cultural-note {
  margin-top: 16px;
  padding: 16px;
  background: #fce4ec;
  border-radius: 8px;
}

.cultural-note h4 {
  margin: 0 0 8px 0;
  font-size: 15px;
  color: #c2185b;
}

.cultural-note p {
  margin: 0;
  font-size: 14px;
  color: #555;
  line-height: 1.6;
}

@media (max-width: 600px) {
  .dialogue-line {
    flex-direction: column;
  }
  
  .speaker-avatar {
    flex-direction: row;
    gap: 8px;
  }
  
  .line-japanese {
    font-size: 18px;
  }
}
</style>
