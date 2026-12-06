import './assets/base.css'

import { createApp } from 'vue'
import App from './App.vue'
import SimpleLayout from './components/layout'
import router from './router'

const app = createApp(App)

app.use(SimpleLayout)
app.use(router)

app.mount('#app')
