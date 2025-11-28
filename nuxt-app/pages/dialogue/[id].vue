<template>
  <div class="dialogue-detail-page">
    <div v-if="isLoading" class="loading">
      <LoadingSpinner />
      <p>載入中...</p>
    </div>

    <div v-else-if="!dialogue" class="not-found">
      <h2>😕 找不到對話</h2>
      <p>請確認對話 ID 是否正確</p>
      <NuxtLink to="/dialogue" class="back-link">
        ← 返回對話列表
      </NuxtLink>
    </div>

    <template v-else>
      <!-- 返回連結 -->
      <NuxtLink to="/dialogue" class="back-link">
        ← 返回對話列表
      </NuxtLink>

      <!-- 對話卡片 -->
      <DialogueCard 
        :dialogue="dialogue"
        @highlight-click="handleHighlightClick"
      />

      <!-- 相關句子 -->
      <section v-if="relatedSentences.length > 0" class="related-sentences">
        <h3>📚 相關句子練習</h3>
        <div class="sentences-list">
          <NuxtLink 
            v-for="sentence in relatedSentences" 
            :key="sentence.id"
            :to="`/lesson/${sentence.id}`"
            class="sentence-link"
          >
            <RubyText 
              :segments="sentence.segments" 
              :text="sentence.japanese"
              :show-furigana="true"
            />
            <span class="sentence-meaning">{{ sentence.english }}</span>
          </NuxtLink>
        </div>
      </section>

      <!-- 導航按鈕 -->
      <div class="navigation">
        <NuxtLink 
          v-if="previousDialogue" 
          :to="`/dialogue/${previousDialogue.id}`"
          class="nav-btn prev"
        >
          <span class="nav-arrow">←</span>
          <span class="nav-text">{{ previousDialogue.title }}</span>
        </NuxtLink>
        <div v-else class="nav-placeholder"></div>

        <NuxtLink 
          v-if="nextDialogue" 
          :to="`/dialogue/${nextDialogue.id}`"
          class="nav-btn next"
        >
          <span class="nav-text">{{ nextDialogue.title }}</span>
          <span class="nav-arrow">→</span>
        </NuxtLink>
        <div v-else class="nav-placeholder"></div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useDialogues } from '~/composables/useDialogues'
import { useLessonsStore } from '~/stores/lessons'
import DialogueCard from '~/components/lesson/DialogueCard.vue'
import RubyText from '~/components/common/RubyText.vue'
import LoadingSpinner from '~/components/common/LoadingSpinner.vue'

definePageMeta({
  layout: 'default'
})

const route = useRoute()
const { dialogues, isLoading, getDialogueById } = useDialogues()
const lessonsStore = useLessonsStore()

const dialogueId = computed(() => route.params.id)

const dialogue = computed(() => {
  return getDialogueById(dialogueId.value)
})

// 相關句子
const relatedSentences = computed(() => {
  if (!dialogue.value || !dialogue.value.relatedSentences) return []
  return dialogue.value.relatedSentences
    .map(id => lessonsStore.getSentenceById(id))
    .filter(Boolean)
})

// 上一個對話
const previousDialogue = computed(() => {
  if (!dialogue.value) return null
  const index = dialogues.value.findIndex(d => d.id === dialogueId.value)
  return index > 0 ? dialogues.value[index - 1] : null
})

// 下一個對話
const nextDialogue = computed(() => {
  if (!dialogue.value) return null
  const index = dialogues.value.findIndex(d => d.id === dialogueId.value)
  return index < dialogues.value.length - 1 ? dialogues.value[index + 1] : null
})

// 處理重點詞彙/文法點擊
const handleHighlightClick = (highlight) => {
  console.log('Highlight clicked:', highlight)
  // 未來可以打開單字卡或文法詳解
}
</script>

<style scoped>
.dialogue-detail-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.loading {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

.not-found {
  text-align: center;
  padding: 60px 20px;
}

.not-found h2 {
  color: #666;
  margin-bottom: 12px;
}

.not-found p {
  color: #999;
  margin-bottom: 24px;
}

.back-link {
  display: inline-block;
  color: #11998e;
  text-decoration: none;
  margin-bottom: 20px;
  font-size: 14px;
  transition: color 0.2s;
}

.back-link:hover {
  color: #0d7d71;
}

.related-sentences {
  margin-top: 32px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.related-sentences h3 {
  margin: 0 0 16px 0;
  font-size: 18px;
  color: #333;
}

.sentences-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sentence-link {
  display: block;
  padding: 12px 16px;
  background: #f8f9fa;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  transition: background 0.2s;
}

.sentence-link:hover {
  background: #e9ecef;
}

.sentence-link :deep(.ruby-text) {
  font-size: 18px;
  color: #333;
}

.sentence-meaning {
  display: block;
  font-size: 13px;
  color: #666;
  margin-top: 4px;
}

.navigation {
  display: flex;
  justify-content: space-between;
  margin-top: 32px;
  gap: 16px;
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  text-decoration: none;
  color: #333;
  transition: transform 0.2s, box-shadow 0.2s;
  max-width: 45%;
}

.nav-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.nav-btn.prev {
  justify-content: flex-start;
}

.nav-btn.next {
  justify-content: flex-end;
}

.nav-arrow {
  font-size: 18px;
  color: #11998e;
}

.nav-text {
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-placeholder {
  flex: 1;
}

@media (max-width: 600px) {
  .navigation {
    flex-direction: column;
  }

  .nav-btn {
    max-width: 100%;
  }
}
</style>
