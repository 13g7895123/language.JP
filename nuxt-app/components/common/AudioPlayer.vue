<template>
  <div class="audio-player">
    <button
      class="play-button"
      :disabled="!src"
      @click="togglePlay"
      :title="isPlaying ? '暫停' : '播放'"
    >
      {{ isPlaying ? '⏸' : '▶' }}
    </button>

    <div class="player-info">
      <div v-if="!browserSupportsAudio" class="no-support">
        您的瀏覽器不支援音頻播放
      </div>
      <div v-else-if="audioError" class="audio-error">
        音頻載入失敗
      </div>
      <div v-else-if="!src" class="no-audio">
        無音頻檔案
      </div>
      <div v-else class="audio-details">
        <span class="time">{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span>
      </div>
    </div>

    <!-- Hidden audio element -->
    <audio
      ref="audioElement"
      :src="src"
      @timeupdate="onTimeUpdate"
      @ended="onEnded"
      @error="onError"
    ></audio>
  </div>
</template>

<script setup>
import { ref, onMounted, defineProps } from 'vue'

const props = defineProps({
  src: {
    type: String,
    required: true
  },
  autoplay: {
    type: Boolean,
    default: false
  }
})

const audioElement = ref(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const browserSupportsAudio = ref(true)
const audioError = ref(false)

onMounted(() => {
  // 檢查瀏覽器是否支援 Audio API
  if (typeof window !== 'undefined' && typeof Audio !== 'undefined') {
    browserSupportsAudio.value = true
  } else {
    browserSupportsAudio.value = false
  }
})

const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const togglePlay = () => {
  if (!audioElement.value) return

  if (isPlaying.value) {
    audioElement.value.pause()
  } else {
    audioElement.value.play().catch((err) => {
      console.error('[AudioPlayer] 播放失敗:', err)
      audioError.value = true
    })
  }
  isPlaying.value = !isPlaying.value
}

const onTimeUpdate = () => {
  if (audioElement.value) {
    currentTime.value = audioElement.value.currentTime
    duration.value = audioElement.value.duration
  }
}

const onEnded = () => {
  isPlaying.value = false
}

const onError = () => {
  console.error('[AudioPlayer] 音頻載入錯誤')
  audioError.value = true
}
</script>

<style scoped>
.audio-player {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  background: #f5f5f5;
  border-radius: 4px;
  user-select: none;
}

.play-button {
  background: #667eea;
  color: white;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  transition: background 0.3s;
  flex-shrink: 0;
}

.play-button:hover:not(:disabled) {
  background: #5568d3;
}

.play-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.player-info {
  flex: 1;
  display: flex;
  align-items: center;
  font-size: 12px;
  color: #666;
}

.no-support {
  color: #c33;
  font-size: 12px;
}

.audio-details {
  display: flex;
  gap: 8px;
}

.time {
  font-weight: 500;
}
</style>
