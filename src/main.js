import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store' 

const app = createApp(App)

app.use(store) // Conecta el estado global 
app.use(router) // Conecta la navegación 

app.mount('#app')