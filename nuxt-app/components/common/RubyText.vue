<template>
  <span class="ruby-text" :class="{ 'show-furigana': showFurigana }">
    <template v-if="segments && segments.length">
      <template v-for="(segment, index) in segments" :key="index">
        <ruby v-if="segment.reading" class="ruby-word">
          {{ segment.text }}<rp>(</rp><rt>{{ segment.reading }}</rt><rp>)</rp>
        </ruby>
        <span v-else class="plain-text">{{ segment.text }}</span>
      </template>
    </template>
    <template v-else>
      <ruby v-if="reading" class="ruby-word">
        {{ text }}<rp>(</rp><rt>{{ reading }}</rt><rp>)</rp>
      </ruby>
      <span v-else>{{ text }}</span>
    </template>
  </span>
</template>

<script setup>
/**
 * RubyText 振假名元件
 * 在漢字上方顯示假名讀音
 * 
 * @example
 * <!-- 簡單用法 -->
 * <RubyText text="日本語" reading="にほんご" />
 * 
 * <!-- 分段用法 -->
 * <RubyText :segments="[
 *   { text: '私', reading: 'わたし' },
 *   { text: 'の' },
 *   { text: '名前', reading: 'なまえ' }
 * ]" />
 */
defineProps({
  /** 要顯示的文字 */
  text: {
    type: String,
    default: ''
  },
  /** 整段文字的讀音 */
  reading: {
    type: String,
    default: ''
  },
  /** 分段資料，每段可有獨立讀音 */
  segments: {
    type: Array,
    default: null
  },
  /** 是否顯示振假名 */
  showFurigana: {
    type: Boolean,
    default: true
  }
})
</script>

<style scoped>
.ruby-text {
  font-size: inherit;
  line-height: 2;
}

.ruby-word {
  ruby-align: center;
}

.ruby-word rt {
  font-size: 0.5em;
  color: #666;
  font-weight: normal;
}

.ruby-text:not(.show-furigana) rt {
  visibility: hidden;
}

.plain-text {
  /* 保持與 ruby 元素相同的間距 */
}

/* 滑鼠懸停時顯示振假名（如果預設隱藏） */
.ruby-text:not(.show-furigana):hover rt {
  visibility: visible;
  color: #764ba2;
}
</style>
