<template>
  <div class="weather-card">
    <div class="favorite-badge" @click="toggleFav">
      {{ isFav ? '⭐' : '☆' }}
    </div>

    <div class="card-content">
      <div class="weather-icon">{{ getIcon(lugar.actual) }}</div>
      <h3 class="location-name">{{ lugar.nombre }}</h3>
      <p class="temperature">{{ lugar.actual }}°C</p>
      
      <div class="stats-preview">
        <span>Min: {{ lugar.stats.min }}°C</span>
        <span>Max: {{ lugar.stats.max }}°C</span>
      </div>

      <router-link :to="'/lugar/' + lugar.id" class="detail-link">
        Ver detalle completo
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const props = defineProps(['lugar'])
const store = useStore()

// Lógica de favoritos conectada al Store
const isFav = computed(() => store.state.favoritos.some(f => f.id === props.lugar.id))
const toggleFav = () => store.commit('TOGGLE_FAVORITO', props.lugar)

// Iconos dinámicos según temperatura
const getIcon = (temp) => {
  if (temp > 25) return '☀️'
  if (temp > 18) return '⛅'
  return '☁️'
}
</script>

<style scoped>
.weather-card {
  background: white;
  border-radius: 15px;
  padding: 25px;
  width: 260px;
  position: relative;
  box-shadow: 0 8px 20px rgba(0,0,0,0.08); /* Sombra profesional */
  border-left: 8px solid #42b983; /* sello verde de Limache */
  transition: transform 0.3s ease;
  text-align: center;
}

.weather-card:hover {
  transform: translateY(-5px);
}

.favorite-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  font-size: 1.4rem;
  cursor: pointer;
  z-index: 10;
}

.weather-icon { font-size: 3.5rem; margin-bottom: 10px; }
.location-name { color: #2c3e50; margin: 10px 0; font-size: 1.3rem; }
.temperature {
  font-size: 2.2rem;
  font-weight: bold;
  color: #42b983;
  margin: 5px 0;
}

.stats-preview {
  display: flex;
  justify-content: space-between;
  color: #7f8c8d;
  font-size: 0.85rem;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.detail-link {
  display: block;
  margin-top: 15px;
  color: #42b983;
  text-decoration: none;
  font-weight: bold;
  font-size: 0.9rem;
}

.detail-link:hover { text-decoration: underline; }
</style>