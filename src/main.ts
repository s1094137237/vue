import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)


// 引入 Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'
// 引入 Bootstrap JS (選填，若需要 Modal, Dropdown 等功能才需引入)
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
app.mount('#app')
