<template>
  <div class="settings-container">
    <h1>設定</h1>
    
    <div class="settings-card">
      <div class="settings-section">
        <h2>帳號設定</h2>
        <div class="setting-item">
          <label>通知</label>
          <input v-model="settings.notifications" type="checkbox" />
        </div>
        <div class="setting-item">
          <label>深色模式</label>
          <input v-model="settings.darkMode" type="checkbox" />
        </div>
      </div>

      <div class="settings-section">
        <h2>學習偏好</h2>
        <div class="setting-item">
          <label for="language">介面語言</label>
          <select id="language" v-model="settings.language">
            <option value="zh-TW">繁體中文</option>
            <option value="zh-CN">簡體中文</option>
            <option value="ja">日本語</option>
            <option value="en">English</option>
          </select>
        </div>
        <div class="setting-item">
          <label for="difficulty">難度等級</label>
          <select id="difficulty" v-model="settings.difficulty">
            <option value="easy">簡單</option>
            <option value="normal">普通</option>
            <option value="hard">困難</option>
          </select>
        </div>
      </div>

      <div class="settings-section">
        <h2>危險區域</h2>
        <button class="btn-danger" @click="handleLogout">登出</button>
      </div>

      <div class="settings-actions">
        <button class="btn-primary" @click="handleSave">保存設定</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useRouter } from 'vue-router'

definePageMeta({
  layout: 'default'
})

const authStore = useAuthStore()
const router = useRouter()

const settings = reactive({
  notifications: true,
  darkMode: false,
  language: 'zh-TW',
  difficulty: 'normal'
})

const handleSave = () => {
  // TODO: 儲存設定
  alert('設定已保存')
}

const handleLogout = async () => {
  if (confirm('確定要登出嗎？')) {
    await authStore.logout()
    await router.push('/auth/login')
  }
}
</script>

<style scoped>
.settings-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 30px;
}

.settings-card {
  background: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.settings-section {
  margin-bottom: 30px;
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
}

.settings-section:last-of-type {
  border-bottom: none;
}

h2 {
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
  font-weight: 600;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding: 10px 0;
}

.setting-item label {
  color: #555;
  font-weight: 500;
}

.setting-item input[type='checkbox'] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.setting-item select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.settings-actions {
  display: flex;
  gap: 10px;
  margin-top: 30px;
}

.btn-primary {
  padding: 10px 20px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s;
}

.btn-primary:hover {
  background: #5568d3;
}

.btn-danger {
  padding: 10px 20px;
  background: #ff4757;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s;
}

.btn-danger:hover {
  background: #ff3838;
}
</style>
