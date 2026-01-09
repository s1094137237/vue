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



<div class="container mt-5">
    <h1 class="mb-4">熱門商品</h1>

    <!-- 格線容器 -->
    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">

        <!-- 單個商品卡片 -->
        <div class="col">
            <div class="card h-100 shadow-sm">
                <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRo-fO1_Hk26zCZj-SHaWE8ZFheWtrw-q4EgDFcuRf0wHWNKnpAbUkNeWA578tZ9GMOj62gMeOjSQQd0jxXQaUm_yYJLI2TEn5Bgl-JHlzR3DrmLvDa_NCFkL7brqRYpB0z3RaRwA&usqp=CAc" class="card-img-top" alt="商品圖片">
                <div class="card-body">
                    <h5 class="card-title">商品名稱 A</h5>
                    <p class="card-text">這裡可以放置商品的簡短描述或特色說明。</p>
                </div>
                <div class="card-footer bg-white">
                    <p class="fs-4 fw-bold text-danger">$999</p>
                    <a href="#" class="btn btn-primary w-100">加入購物車</a>
                </div>
            </div>
        </div>

        <!-- 重複此 "col" 區塊以增加更多商品 -->
        <div class="col">
            <div class="card h-100 shadow-sm">
                <img src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRknfLtq65KUW6g__xGJ3vb0IQHi9hjpZ_XLoCnZvSF_308e-1IgJdq-SgzhW1nNJC2XqwHXyzUB9f9mScB_yoDsb6cw5CZgWtevHptgpNQHhjThkuD63HkuCVGi2LRmyTFnFB5YuQ&usqp=CAc" class="card-img-top" alt="商品圖片">
                <div class="card-body">
                    <h5 class="card-title">商品名稱 B</h5>
                    <p class="card-text">這是一款高品質的精選商品。</p>
                </div>
                <div class="card-footer bg-white">
                    <p class="fs-4 fw-bold text-danger">$1250</p>
                    <a href="#" class="btn btn-primary w-100">加入購物車</a>
                </div>
            </div>
        </div>

        <div class="col">
            <div class="card h-100 shadow-sm">
                <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ6zzN4irOtN_0AN9viNXdEBDwYJ0DKCrayRQN69MdoRXDK7TVES1uqxI8phhpiILLrqWyW5BSFBLaLgQ46WKFXIWH2YMF-TG5yq95dfYo4-70-tg84VS5yQ-go1EAFfwgFOVbXeQ&usqp=CAc" class="card-img-top" alt="商品圖片">
                <div class="card-body">
                    <h5 class="card-title">商品名稱 C</h5>
                    <p class="card-text">限時優惠，售完為止！</p>
                </div>
                <div class="card-footer bg-white">
                    <p class="fs-4 fw-bold text-danger">$750</p>
                    <a href="#" class="btn btn-primary w-100">加入購物車</a>
                </div>
            </div>
        </div>

        <div class="col">
            <div class="card h-100 shadow-sm">
                <img src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT40M8dzgF8-ieGNFdjUbHQKxg0EkTLGi7wcNxNqioBML_59z76pba-M9gxZX_Qw11jliVXwausmVHzCoZxZ52aykPadHqaRm7W2VOiN-ypKPgJKBMAL3bc4Q" class="card-img-top" alt="商品圖片">
                <div class="card-body">
                    <h5 class="card-title">商品名稱 D</h5>
                    <p class="card-text">最新的款式，趕快帶回家。</p>
                </div>
                <div class="card-footer bg-white">
                    <p class="fs-4 fw-bold text-danger">$2100</p>
                    <a href="#" class="btn btn-primary w-100">加入購物車</a>
                </div>
            </div>
        </div>

    </div>
</div>



</template>


<style scoped>

</style>

