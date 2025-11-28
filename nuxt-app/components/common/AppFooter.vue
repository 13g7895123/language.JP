<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-section">
        <h3>關於我們</h3>
        <p>日語沉浸式學習平台 - 幫助您掌握日文的最佳工具</p>
      </div>

      <div class="footer-section">
        <h3>快速連結</h3>
        <ul>
          <li><NuxtLink to="/">首頁</NuxtLink></li>
          <li><NuxtLink to="/lesson">課程</NuxtLink></li>
          <li><NuxtLink to="/kana">50音</NuxtLink></li>
          <li><NuxtLink to="/review">複習</NuxtLink></li>
        </ul>
      </div>

      <div class="footer-section">
        <h3>支援</h3>
        <ul>
          <li><a href="#">常見問題</a></li>
          <li><a href="#">聯絡我們</a></li>
          <li><a href="#">隱私政策</a></li>
          <li><a href="#">服務條款</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; 2025 日語沉浸式學習平台。保留所有權利。</p>
    </div>
  </footer>
</template>

<script setup>
// Footer 元件
</script>

<style scoped>
.app-footer {
  background: #333;
  color: #aaa;
  padding: 40px 20px 20px;
  margin-top: 60px;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.footer-section h3 {
  color: white;
  font-size: 16px;
  margin-bottom: 15px;
}

.footer-section p {
  line-height: 1.6;
  font-size: 14px;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section li {
  margin-bottom: 8px;
}

.footer-section a {
  color: #aaa;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-section a:hover {
  color: white;
}

.footer-bottom {
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 20px;
  border-top: 1px solid #555;
  text-align: center;
  font-size: 12px;
  color: #666;
}
</style>
