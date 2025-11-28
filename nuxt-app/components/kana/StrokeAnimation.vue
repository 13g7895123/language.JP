<template>
  <div class="stroke-animation">
    <div class="animation-header">
      <h4>筆順動畫：{{ kana.character }}</h4>
      <p class="subtitle">{{ kana.romaji }} ({{ kana.pronunciation }})</p>
    </div>

    <div class="animation-container">
      <svg 
        :viewBox="`0 0 200 200`"
        class="stroke-svg"
      >
        <!-- 背景網格 -->
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f0f0f0" stroke-width="0.5"/>
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#grid)"/>

        <!-- 顯示所有筆劃（靜態）-->
        <g class="strokes-all" opacity="0.1">
          <path 
            v-for="(stroke, index) in generateStrokes()"
            :key="`static-${index}`"
            :d="stroke"
            fill="none"
            stroke="#ccc"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>

        <!-- 動畫筆劃 -->
        <path 
          v-for="(stroke, index) in generateStrokes()"
          :key="`animated-${index}`"
          :d="stroke"
          fill="none"
          :stroke="`hsl(${(index * 360) / generateStrokes().length}, 70%, 50%)`"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
          :class="['stroke-path', `stroke-${index}`]"
          :style="{ '--stroke-index': index }"
        />
      </svg>
    </div>

    <div class="animation-controls">
      <button 
        :class="['btn-play', { playing: isPlaying }]"
        @click="toggleAnimation"
      >
        {{ isPlaying ? '暫停' : '播放' }}
      </button>
      <button 
        class="btn-reset"
        @click="resetAnimation"
      >
        重置
      </button>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${progress}%` }"></div>
      </div>
    </div>

    <div class="instruction">
      <p>筆劃數：<strong>{{ kana.strokeCount }}</strong></p>
      <p>觀看動畫學習正確的筆順和筆劃方向</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  kana: {
    type: Object,
    required: true
  }
})

const isPlaying = ref(false)
const progress = ref(0)
let animationInterval = null

const generateStrokes = () => {
  // 根據筆劃數生成示例筆劃路徑
  // 實際應用中應該使用真實的 SVG 路徑數據
  const strokeCount = props.kana.strokeCount
  const strokes = []
  
  for (let i = 0; i < strokeCount; i++) {
    // 生成簡單的示例筆劃
    const startX = 30 + (i % 2) * 80
    const startY = 50 + Math.floor(i / 2) * 60
    const endX = startX + 60
    const endY = startY + 40
    strokes.push(`M ${startX} ${startY} L ${endX} ${endY}`)
  }
  
  return strokes
}

const toggleAnimation = () => {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) {
    startAnimation()
  } else {
    stopAnimation()
  }
}

const resetAnimation = () => {
  isPlaying.value = false
  progress.value = 0
  stopAnimation()
  // 重置 CSS 動畫
  const svgElement = document.querySelector('.stroke-svg')
  if (svgElement) {
    svgElement.style.animation = 'none'
    setTimeout(() => {
      svgElement.style.animation = ''
    }, 10)
  }
}

const startAnimation = () => {
  let startTime = Date.now()
  const duration = 3000 // 3 秒內完成所有筆劃

  animationInterval = setInterval(() => {
    const elapsed = Date.now() - startTime
    progress.value = Math.min((elapsed / duration) * 100, 100)

    if (progress.value >= 100) {
      stopAnimation()
      isPlaying.value = false
    }
  }, 50)
}

const stopAnimation = () => {
  if (animationInterval) {
    clearInterval(animationInterval)
    animationInterval = null
  }
}

onUnmounted(() => {
  stopAnimation()
})
</script>

<style scoped>
.stroke-animation {
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
}

.animation-header {
  text-align: center;
  margin-bottom: 20px;
}

.animation-header h4 {
  font-size: 24px;
  color: #333;
  margin-bottom: 4px;
}

.subtitle {
  color: #999;
  font-size: 14px;
  margin: 0;
}

.animation-container {
  background: #fafafa;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 16px;
}

.stroke-svg {
  width: 100%;
  height: auto;
  max-width: 300px;
  margin: 0 auto;
  display: block;
}

.stroke-path {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: drawStroke 3s linear forwards;
}

.stroke-0 {
  animation-delay: 0s;
}

.stroke-1 {
  animation-delay: 0.4s;
}

.stroke-2 {
  animation-delay: 0.8s;
}

.stroke-3 {
  animation-delay: 1.2s;
}

.stroke-4 {
  animation-delay: 1.6s;
}

@keyframes drawStroke {
  to {
    stroke-dashoffset: 0;
  }
}

.animation-controls {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 16px;
}

.btn-play,
.btn-reset {
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  font-size: 14px;
}

.btn-play {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-play:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-play.playing {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.btn-reset {
  background: #f0f0f0;
  color: #333;
}

.btn-reset:hover {
  background: #e0e0e0;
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
  transition: width 0.1s linear;
}

.instruction {
  background: #f5f5f5;
  border-radius: 4px;
  padding: 12px;
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

.instruction p {
  margin: 4px 0;
}

.instruction strong {
  color: #333;
}
</style>
