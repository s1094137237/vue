<script setup>

//引用橫幅

// 1. 引用 Swiper 組件
import { Swiper, SwiperSlide } from 'swiper/vue';
// 2. 引用所需模組（自動播放、分頁、左右箭頭）
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// 3. 引用 Swiper 樣式（必須引用，否則會跑版）
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';



// 輪播資料
const banners = [
  { id: 1, img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1912&q=80', title: '春季新品上市' },
  { id: 2, img: 'https://images.unsplash.com/photo-1497581175344-8a5f1a0142a5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1916&q=80', title: '夏季優惠 5 折起' },
  { id: 3, img: 'https://images.unsplash.com/photo-1472555950005-7fa40ece7f6a?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2050&q=80', title: '會員限時免運' }
];

const modules = [Autoplay, Pagination, Navigation];


//最新消息

/*
//import { ref, onMounted } from 'vue';
import axios from 'axios';


// 1. 定義響應式變數
const allNews1 = ref([]);

// 2. 將 API 讀取邏輯封裝在非同步函式中
const fetchUsers = async () => {
  try {
    const response = await axios.get('http://localhost:8888/laravel/public/index.php/api/users');

    // 3. 寫入變數 (注意使用 .value)
    // 提示：Laravel API 資料通常在 response.data 中
    allNews1.value = response.data;

    console.log("資料讀取成功：", allNews1.value);
  } catch (error) {
    console.error("捕捉到錯誤了！", error);
  }
};

// 4. 在組件掛載後執行，避免阻塞 setup 渲染
computed(() => {
  fetchUsers();
});
*/


// 1. 原始資料 (共 6 筆)

import { ref, computed } from 'vue';
const allNews = ref([
  { id: 1, date: '2026-01-08', category: '系統', title: 'Bootstrap 6 預覽版現已發佈', badgeClass: 'text-bg-primary' },
  { id: 2, date: '2026-01-07', category: '技術', title: 'Vue 3.6 Vapor Mode 效能評測', badgeClass: 'text-bg-success' },
  { id: 3, date: '2026-01-06', category: '活動', title: '前端開發者年會開始報名', badgeClass: 'text-bg-info text-white' },
  { id: 4, date: '2026-01-05', category: '公告', title: '春節期間伺服器維護通知', badgeClass: 'text-bg-warning' },
  { id: 5, date: '2026-01-04', category: '技術', title: 'TypeScript 5.x 新特性解析', badgeClass: 'text-bg-success' },
  { id: 6, date: '2026-01-03', category: '系統', title: '資安漏洞修補更新 (v2.1.0)', badgeClass: 'text-bg-danger' },
]);

// 2. 分頁狀態
const currentPage = ref(1);
const pageSize = 3;

// 3. 計算總頁數
const totalPages = computed(() => Math.ceil(allNews.value.length / pageSize));

// 4. 計算當前頁面要顯示的資料 (核心邏輯)
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  const end = start + pageSize;
  return allNews.value.slice(start, end);
});

</script>

<template>
<!--引用橫幅-->
<div class="banner-container">
    <swiper
      :modules="modules"
      :slides-per-view="1"
      :loop="true"
      :autoplay="{ delay: 3000, disableOnInteraction: false }"
      :pagination="{ clickable: true }"
      navigation
      class="my-banner"
    >
      <swiper-slide v-for="item in banners" :key="item.id">
        <div class="slide-content">
          <img :src="item.img" :alt="item.title" />
          <div class="overlay">
            <h2>{{ item.title }}</h2>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>



<div class="container my-5">
    <h2 class="mb-4 fw-bold">最新消息</h2>

    <!-- 消息表格 -->
    <div class="table-responsive shadow-sm rounded">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-light">
          <tr>
            <th style="width: 150px">日期</th>
            <th style="width: 120px">類別</th>
            <th>標題</th>
          </tr>
        </thead>
        <tbody>
          <!-- 使用 v-for 渲染當前頁面的資料 -->
          <tr v-for="news in paginatedData" :key="news.id">
            <td class="text-muted">{{ news.date }}</td>
            <td>
              <span :class="['badge', news.badgeClass]">{{ news.category }}</span>
            </td>
            <td class="fw-medium">{{ news.title }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 分頁控制項 -->
    <nav class="mt-4">
      <ul class="pagination justify-content-center">
        <!-- 上一頁 -->
        <li class="page-item" :class="{ disabled: currentPage === 1 }">
          <a class="page-link" href="#" @click.prevent="currentPage--">上一頁</a>
        </li>

        <!-- 頁碼 -->
        <li
          v-for="page in totalPages"
          :key="page"
          class="page-item"
          :class="{ active: currentPage === page }"
        >
          <a class="page-link" href="#" @click.prevent="currentPage = page">{{ page }}</a>
        </li>

        <!-- 下一頁 -->
        <li class="page-item" :class="{ disabled: currentPage === totalPages }">
          <a class="page-link" href="#" @click.prevent="currentPage++">下一頁</a>
        </li>
      </ul>
    </nav>

    <p class="text-center text-muted small mt-2">
      顯示第 {{ currentPage }} 頁，共 {{ totalPages }} 頁
    </p>
  </div>



<hr>
<div class="container mt-5">
  <div class="row align-items-center"> <!-- align-items-center 讓左右內容垂直居中 -->

    <!-- 左邊區塊：圖片 (在桌機佔 6/12 寬度，手機佔 12/12) -->
    <div class="col-md-6 mb-4 mb-md-0">
<!-- ratio ratio-16x9 代表 16:9 比例，也可以用 ratio-4x3 或客製化 -->
  <div class="ratio ratio-4x3 h-100">
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57839.97730683255!2d121.49192342167969!3d25.034122200000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3442abb6da80a7ad%3A0xacc4d11dc963103c!2z5Y-w5YyXMTAx6LO854mp5Lit5b-D!5e0!3m2!1szh-TW!2stw!4v1767783667655!5m2!1szh-TW!2stw" width="100%" height="500%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <!-- img-fluid 確保圖片不超過容器寬度，rounded 是圓角，shadow 是陰影 -->
    </div>
    </div>

    <!-- 右邊區塊：Form 表單 -->
    <div class="col-md-6">
      <div class="p-4 border rounded bg-light">
        <h2 class="mb-4">聯繫我們</h2>
        <form>
          <div class="mb-3">
            <label for="name" class="form-label">姓名</label>
            <input type="text" class="form-control" id="name" placeholder="請輸入姓名">
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">電子郵件</label>
            <input type="email" class="form-control" id="email" placeholder="name@example.com">
          </div>
          <div class="mb-3">
            <label for="message" class="form-label">留言內容</label>
            <textarea class="form-control" id="message" rows="3"></textarea>
          </div>
          <button type="submit" class="btn btn-primary w-100">送出表單</button>
        </form>
      </div>
    </div>

  </div>
</div>



</template>


<style scoped>

/*引用橫幅*/
.banner-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.my-banner {
  /*border-radius: 12px; 圓角*/
  overflow: hidden;
}

.slide-content {
  position: relative;
  width: 100%;
  height: 400px; /* 可根據需求調整高度 */
}

.slide-content img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 確保圖片不變形地填充 */
}

.overlay {
  position: absolute;
  bottom: 40px;
  left: 40px;
  color: white;
  text-shadow: 0 2px 10px rgba(0,0,0,0.5);
}

/* 修改 Swiper 分頁點點的顏色 (選用) */
:deep(.swiper-pagination-bullet-active) {
  background: #42b883;
}
/*引用橫幅*/

</style>

