import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { initData } from './utils/initData'

import './assets/css/main.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

initData()

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')