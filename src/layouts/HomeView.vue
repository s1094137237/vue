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

