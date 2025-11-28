<template>
  <div class="profile-container">
    <div class="profile-header">
      <h1>個人資訊</h1>
      <button class="btn-edit" @click="toggleEdit">
        {{ isEditing ? '完成' : '編輯' }}
      </button>
    </div>

    <div v-if="userAuth" class="profile-card">
      <div class="profile-section">
        <h2>基本資訊</h2>
        
        <div v-if="!isEditing" class="profile-info">
          <div class="info-item">
            <label>Email</label>
            <p>{{ userAuth.email }}</p>
          </div>
          <div class="info-item">
            <label>名稱</label>
            <p>{{ userAuth.name }}</p>
          </div>
          <div class="info-item">
            <label>程度</label>
            <p>{{ getLevelLabel(userAuth.level) }}</p>
          </div>
          <div class="info-item">
            <label>加入日期</label>
            <p>{{ formatDate(userAuth.createdAt) }}</p>
          </div>
        </div>

        <div v-else class="profile-form">
          <div class="form-group">
            <label for="edit-name">名稱</label>
            <input
              id="edit-name"
              v-model="editForm.name"
              type="text"
            />
          </div>
          <div class="form-group">
            <label for="edit-level">程度</label>
            <select id="edit-level" v-model="editForm.level">
              <option value="beginner">初級</option>
              <option value="elementary">初等</option>
              <option value="intermediate">中級</option>
              <option value="advanced">高級</option>
            </select>
          </div>
        </div>
      </div>

      <div class="profile-section">
        <h2>學習統計</h2>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-value">{{ Math.round(statistics.lessonsProgress) }}%</div>
            <div class="stat-label">課程進度</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ Math.round(statistics.kanaProgress) }}%</div>
            <div class="stat-label">50音進度</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ statistics.reviewCount }}</div>
            <div class="stat-label">複習次數</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ Math.round(statistics.totalStudyTime / 60) }}</div>
            <div class="stat-label">學習小時</div>
          </div>
        </div>
      </div>

      <div v-if="isEditing" class="profile-actions">
        <button class="btn-primary" @click="handleSave">保存</button>
        <button class="btn-secondary" @click="toggleEdit">取消</button>
      </div>
    </div>

    <div v-else class="profile-empty">
      <p>請先登入</p>
      <NuxtLink to="/auth/login" class="btn-primary">登入</NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useUserStore } from '~/stores/user'
import { formatDate } from '~/utils/formatters'

definePageMeta({
  layout: 'default'
})

const authStore = useAuthStore()
const userStore = useUserStore()

const isEditing = ref(false)
const editForm = ref({
  name: '',
  level: 'beginner'
})

const userAuth = computed(() => authStore.user)

const statistics = computed(() => {
  return userStore.getStatistics()
})

const toggleEdit = () => {
  if (!isEditing.value) {
    editForm.value = {
      name: userAuth.value?.name || '',
      level: userAuth.value?.level || 'beginner'
    }
  }
  isEditing.value = !isEditing.value
}

const handleSave = () => {
  if (userAuth.value) {
    authStore.updateUser({
      name: editForm.value.name,
      level: editForm.value.level
    })
  }
  isEditing.value = false
}

const getLevelLabel = (level) => {
  const labels = {
    beginner: '初級 - 完全不懂日文',
    elementary: '初等 - 會基本50音',
    intermediate: '中級 - 有基礎文法知識',
    advanced: '高級 - 流暢使用者'
  }
  return labels[level] || '未知'
}
</script>

<style scoped>
.profile-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 2px solid #eee;
  padding-bottom: 20px;
}

h1 {
  font-size: 28px;
  color: #333;
}

.btn-edit {
  background: #667eea;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-edit:hover {
  background: #5568d3;
}

.profile-card {
  background: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.profile-section {
  margin-bottom: 30px;
}

.profile-section:last-child {
  margin-bottom: 0;
}

h2 {
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.profile-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.info-item {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 4px;
}

.info-item label {
  display: block;
  font-weight: 600;
  color: #666;
  margin-bottom: 8px;
  font-size: 12px;
  text-transform: uppercase;
}

.info-item p {
  color: #333;
  font-size: 16px;
}

.profile-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.form-group input,
.form-group select {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}

.stat-item {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 12px;
  opacity: 0.9;
  text-transform: uppercase;
}

.profile-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-primary,
.btn-secondary {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5568d3;
}

.btn-secondary {
  background: #eee;
  color: #333;
}

.btn-secondary:hover {
  background: #ddd;
}

.profile-empty {
  text-align: center;
  padding: 40px 20px;
  background: #f9f9f9;
  border-radius: 8px;
}

.profile-empty p {
  font-size: 18px;
  color: #666;
  margin-bottom: 20px;
}
</style>
