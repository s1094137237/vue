<script setup lang="ts" >
import { ref } from 'vue';
import Header from './layouts/Header.vue';
import Footer from './layouts/Footer.vue';

import V_Goods from './layouts/V_Goods.vue';
import Main from './layouts/Main.vue';


// 使用 ref 記錄當前要顯示哪一個組件
const currentView = ref('Main');

// 切換頁面的方法
const goToGoods = () => {
  currentView.value = 'Goods';
};
const goToHome = () => {
  currentView.value = 'Main';
};

</script>

<template>
  <Header />
  <router-view />

  <Footer />
</template>

<style scoped >

</style>


