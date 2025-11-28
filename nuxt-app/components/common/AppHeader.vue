<template>
  <header class="app-header">
    <div class="header-container">
      <div class="logo">
        <NuxtLink to="/">
          <span class="logo-text">日語學習</span>
        </NuxtLink>
      </div>

      <nav class="nav-menu">
        <NuxtLink to="/" class="nav-link">首頁</NuxtLink>
        <NuxtLink to="/lesson" class="nav-link">課程</NuxtLink>
        <NuxtLink to="/kana" class="nav-link">50音</NuxtLink>
        <NuxtLink to="/review" class="nav-link">複習</NuxtLink>
      </nav>

      <div class="header-actions">
        <div v-if="authStore.isAuthenticated" class="user-menu">
          <span class="username">{{ authStore.user?.name }}</span>
          <NuxtLink to="/profile" class="btn-link">個人資訊</NuxtLink>
          <button class="btn-logout" @click="handleLogout">登出</button>
        </div>
        <div v-else class="auth-menu">
          <NuxtLink to="/auth/login" class="btn-link">登入</NuxtLink>
          <NuxtLink to="/auth/register" class="btn-primary">註冊</NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '~/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = async () => {
  await authStore.logout()
  await router.push('/auth/login')
}
</script>

<style scoped>
.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
}

.logo {
  flex-shrink: 0;
}

.logo a {
  text-decoration: none;
  display: flex;
  align-items: center;
}

.logo-text {
  font-size: 20px;
  font-weight: bold;
  color: white;
}

.nav-menu {
  display: flex;
  gap: 20px;
  flex: 1;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background 0.3s;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
}

.header-actions {
  display: flex;
  gap: 15px;
  align-items: center;
}

.user-menu,
.auth-menu {
  display: flex;
  gap: 12px;
  align-items: center;
}

.username {
  color: white;
  font-size: 14px;
}

.btn-link {
  color: white;
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 4px;
  transition: background 0.3s;
  font-size: 14px;
}

.btn-link:hover {
  background: rgba(255, 255, 255, 0.2);
}

.btn-primary {
  background: white;
  color: #667eea;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  text-decoration: none;
  display: inline-block;
  transition: background 0.3s;
}

.btn-primary:hover {
  background: #f0f0f0;
}

.btn-logout {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.btn-logout:hover {
  background: rgba(255, 255, 255, 0.3);
}

@media (max-width: 768px) {
  .header-container {
    flex-wrap: wrap;
  }

  .nav-menu {
    flex-basis: 100%;
    order: 3;
  }
}
</style>
