
import { createApp } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './styles/main.css'
import App from './App.vue'

const app = createApp(App)

app.mount('#app')

AOS.init({
  duration: 1000,
  easing: 'ease-out',
  once: true,
  offset: 100,
})
