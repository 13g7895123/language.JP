<template>
  <div class="auth-container">
    <div class="auth-card">
      <h1>註冊</h1>
      
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="example@email.com"
            required
          />
        </div>

        <div class="form-group">
          <label for="name">名稱</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            placeholder="您的名稱"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">密碼</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="至少 8 個字元（需含大寫和數字）"
            required
          />
        </div>

        <div class="form-group">
          <label for="level">日文程度</label>
          <select id="level" v-model="form.level" required>
            <option value="beginner">初級 - 完全不懂日文</option>
            <option value="elementary">初等 - 會基本50音</option>
            <option value="intermediate">中級 - 有基礎文法知識</option>
            <option value="advanced">高級 - 流暢使用者</option>
          </select>
        </div>

        <button type="submit" :disabled="isLoading" class="btn-primary">
          {{ isLoading ? '註冊中...' : '註冊' }}
        </button>
      </form>

      <div v-if="error" class="error-message">
        {{ error }}
      </div>

      <p class="auth-link">
        已有帳號？<NuxtLink to="/auth/login">立即登入</NuxtLink>
      </p>

      <div v-if="showKanaRecommendation" class="kana-recommendation">
        <h3>📝 推薦課程</h3>
        <p>根據您的程度，我們推薦先完成 50 音課程以奠定基礎。</p>
        <NuxtLink to="/kana" class="btn-kana">開始 50 音課程</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useRouter } from 'vue-router'

definePageMeta({
  layout: 'default'
})

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  name: '',
  password: '',
  level: 'beginner'
})

const isLoading = ref(false)
const error = ref(null)

// 計算是否顯示50音推薦（初級和初等級別）
const showKanaRecommendation = computed(() => {
  return ['beginner', 'elementary'].includes(form.level)
})

const handleRegister = async () => {
  error.value = null
  isLoading.value = true

  try {
    const success = await authStore.register(form)
    if (success) {
      // 根據程度推薦課程
      if (['beginner', 'elementary'].includes(form.level)) {
        // 初級使用者導向50音課程
        await router.push('/kana')
      } else {
        // 中級以上導向首頁
        await router.push('/')
      }
    } else {
      error.value = authStore.error
    }
  } catch (err) {
    error.value = '註冊發生錯誤'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.auth-card {
  background: white;
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-size: 24px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-weight: 500;
}

input,
select {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

input:focus,
select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.btn-primary {
  width: 100%;
  padding: 12px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-primary:hover:not(:disabled) {
  background: #5568d3;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  margin-top: 20px;
  padding: 12px;
  background: #fee;
  color: #c33;
  border-radius: 4px;
  font-size: 14px;
}

.auth-link {
  text-align: center;
  margin-top: 20px;
  color: #666;
}

.auth-link a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}

.auth-link a:hover {
  text-decoration: underline;
}

.kana-recommendation {
  margin-top: 24px;
  padding: 16px;
  background: #f0f7ff;
  border: 2px solid #667eea;
  border-radius: 6px;
  text-align: center;
}

.kana-recommendation h3 {
  margin: 0 0 8px 0;
  font-size: 16px;
  color: #667eea;
}

.kana-recommendation p {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #666;
}

.btn-kana {
  display: inline-block;
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.2s;
}

.btn-kana:hover {
  transform: scale(1.05);
}
</style>
