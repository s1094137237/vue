
<script setup>
import { ref } from 'vue'

// 引用全域 CSS
import '../assets/css/main.css'

// 控制手機版選單的顯示狀態
const isMenuOpen = ref(false)

// 選單資料（實務上常從這裡動態產生）
const menuItems = [
  { name: '首頁', link: '/' },
  { name: '產品介紹', link: '/goods' },
]

//切換選單的函式
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

</script>
<template>
  <nav class="navbar">
    <div class="logo">

  <a href="/" class="text-decoration-none text-white  text-dark">
  品茗咖啡
  </a>
  </div>

    <!-- 電腦版選單 (在寬螢幕顯示) -->
    <ul class="nav-links desktop-menu">
      <li v-for="item in menuItems" :key="item.name">
  <a v-if="item.link.startsWith('#')" :href="item.link">{{ item.name }}</a>
  <router-link v-else :to="item.link">{{ item.name }}</router-link>
      </li>
      <li>
      </li>
    </ul>

    <!-- 漢堡按鈕 (僅在手機版顯示) -->
    <button class="hamburger" @click="toggleMenu">
      <span :class="{ 'active': isMenuOpen }"></span>
    </button>

    <!-- 手機版隱藏選單 (使用 v-show 切換) -->
    <Transition name="slide">
      <ul v-show="isMenuOpen" class="mobile-menu">
        <li v-for="item in menuItems" :key="item.name" @click="isMenuOpen = false">
          <a :href="item.link">{{ item.name }}</a>
        </li>
      </ul>
    </Transition>
  </nav>

</template>

<style scoped>

</style>
