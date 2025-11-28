<template>
  <div class="word-highlight">
    <span
      class="highlighted-word"
      :class="{ active: isActive }"
      @click="handleClick"
    >
      {{ word }}
    </span>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref } from 'vue'

const props = defineProps({
  word: {
    type: String,
    required: true
  },
  wordId: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['select'])

const isActive = ref(false)

const handleClick = () => {
  isActive.value = !isActive.value
  emit('select', {
    word: props.word,
    wordId: props.wordId,
    isActive: isActive.value
  })
}
</script>

<style scoped>
.word-highlight {
  display: inline;
}

.highlighted-word {
  cursor: pointer;
  position: relative;
  padding: 2px 4px;
  border-radius: 2px;
  transition: all 0.2s;
  background-color: transparent;
}

.highlighted-word:hover {
  background-color: #fff3cd;
  text-decoration: underline;
}

.highlighted-word.active {
  background-color: #ffe8cc;
  border-bottom: 2px solid #ff9800;
  font-weight: 600;
}
</style>
