<script setup>

// 選單資料（實務上常從這裡動態產生）
const menuItems = [
  { name: '首頁', link: '/' },
  { name: '產品介紹', link: '/goods' },
  { name: '關於我們', link: '#' },
  { name: '聯絡我們', link: '#' }
]

</script>

<template>
<footer class="footer mt-5 py-5 bg-light border-top">
  <div class="container text-center">
    <span class="text-muted">&copy; 2026 Company, Inc</span>
  </div>
    <!--
    <ul class="nav col-md-4 justify-content-end">
      <li class="nav-item"><a href="#" class="nav-link px-2 text-muted">首頁</a></li>
      <li class="nav-item"><a href="#" class="nav-link px-2 text-muted">特性</a></li>
      <li class="nav-item"><a href="#" class="nav-link px-2 text-muted">定價</a></li>
    </ul>
    -->

  </footer>

</template>
