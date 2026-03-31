<template>
  <div class="favoritos-page">
    <h1 class="main-title">App de Clima - Limache</h1>
    
    <div class="glass-container">
      <div class="header-fav">
        <span class="icon-fav">🌟</span>
        <h2>Mis Lugares Favoritos</h2>
      </div>

      <p v-if="usuario" class="welcome-msg">
        Hola <strong>{{ usuario.nombre }}</strong>, estos son tus rincones preferidos:
      </p>

      <div v-if="favoritos.length > 0" class="weather-grid">
        <WeatherCard 
          v-for="lugar in favoritos" 
          :key="lugar.id" 
          :lugar="lugar" 
        />
      </div>

      <div v-else class="empty-state">
        <p>Aún no tienes favoritos en tu lista.</p>
        <router-link to="/" class="btn-explore">Explorar más lugares</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import WeatherCard from '../components/WeatherCard.vue'

const store = useStore()

const usuario = computed(() => store.state.usuario)
const favoritos = computed(() => store.state.favoritos)
</script>

<style scoped>
.favoritos-page { 
  padding: 40px 5%; 
  text-align: center; 
  background: #f0f4f8; 
  min-height: 100vh; 
}

.main-title { font-size: 2.5rem; color: #2c3e50; margin-bottom: 30px; }

.glass-container {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  max-width: 1000px;
  margin: 0 auto;
}

.header-fav { display: flex; align-items: center; justify-content: center; gap: 15px; margin-bottom: 10px; }
.icon-fav { font-size: 2rem; }
.welcome-msg { color: #34495e; margin-bottom: 30px; }

.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 25px;
  margin-top: 20px;
  justify-items: center;
}

.empty-state { padding: 40px 0; color: #7f8c8d; }
.empty-state p { margin-bottom: 25px; font-size: 1.1rem; }

.btn-explore {
  display: inline-block;
  background: #42b983;
  color: white;
  text-decoration: none;
  padding: 12px 35px;
  border-radius: 25px;
  font-weight: bold;
  transition: background 0.3s ease;
}

.btn-explore:hover { background: #3aa876; }
</style>
