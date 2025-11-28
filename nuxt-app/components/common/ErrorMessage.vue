<template>
  <div v-if="isVisible" class="error-message" :class="type">
    <div class="error-content">
      <span class="error-icon">⚠</span>
      <span class="error-text">{{ message }}</span>
      <button v-if="dismissible" class="error-close" @click="close">✕</button>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue'

const props = defineProps({
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'error',
    validator: (v) => ['error', 'warning', 'info', 'success'].includes(v)
  },
  dismissible: {
    type: Boolean,
    default: true
  },
  autoClose: {
    type: Number,
    default: 0 // 0 means no auto close
  }
})

const emit = defineEmits(['close'])

const isVisible = ref(true)

const close = () => {
  isVisible.value = false
  emit('close')
}

// Auto close if specified
if (props.autoClose > 0) {
  setTimeout(() => {
    close()
  }, props.autoClose)
}
</script>

<style scoped>
.error-message {
  padding: 12px 16px;
  border-radius: 4px;
  margin-bottom: 16px;
  animation: slideIn 0.3s ease-in-out;
}

@keyframes slideIn {
  from {
    transform: translateY(-10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.error-message.error {
  background: #ffe8e8;
  border-left: 4px solid #ff4757;
  color: #d63447;
}

.error-message.warning {
  background: #fff3cd;
  border-left: 4px solid #ffc107;
  color: #856404;
}

.error-message.info {
  background: #d1ecf1;
  border-left: 4px solid #17a2b8;
  color: #0c5460;
}

.error-message.success {
  background: #d4edda;
  border-left: 4px solid #28a745;
  color: #155724;
}

.error-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.error-icon {
  font-size: 18px;
  font-weight: bold;
  flex-shrink: 0;
}

.error-text {
  flex: 1;
  font-size: 14px;
}

.error-close {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-size: 18px;
  padding: 0;
  opacity: 0.7;
  transition: opacity 0.3s;
}

.error-close:hover {
  opacity: 1;
}
</style>
