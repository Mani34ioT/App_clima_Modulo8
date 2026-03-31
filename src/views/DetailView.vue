<template>
  <div class="detail-page" v-if="lugar">
    <h1 class="page-title">App de Clima - Limache</h1>
    
    <div class="detail-card">
      <div class="card-accent"></div>
      <div class="card-inner">
        <h2>Detalle de {{ lugar.nombre }}</h2>
        <p class="current-temp">Clima actual: <strong>{{ lugar.actual }}°C</strong></p>
        
        <hr class="divider" />
        
        <h3>Estadísticas Semanales</h3>
        <div class="stats-list">
          <div class="stat-item">🌡️ Mínima: <strong>{{ lugar.stats.min }}°C</strong></div>
          <div class="stat-item">🔥 Máxima: <strong>{{ lugar.stats.max }}°C</strong></div>
          <div class="stat-item">📈 Promedio: <strong>{{ lugar.stats.prom }}°C</strong></div>
        </div>

        <router-link to="/" class="back-link">← Volver al inicio</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'

const route = useRoute()
const store = useStore()

// Buscamos el lugar en la lista que trajo la API
const lugar = computed(() => 
  store.state.lugares.find(l => l.id === parseInt(route.params.id))
)
</script>

<style scoped>
.detail-page { padding: 50px 20px; text-align: center; }
.page-title { color: #2c3e50; font-size: 2.2rem; margin-bottom: 40px; }

.detail-card {
  background: white;
  max-width: 500px;
  margin: 0 auto;
  border-radius: 15px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.1);
  display: flex;
  overflow: hidden;
}

.card-accent { width: 10px; background: #42b983; }
.card-inner { padding: 40px; flex: 1; }

.current-temp { font-size: 1.4rem; color: #34495e; margin: 20px 0; }
.divider { border: 0; border-top: 1px solid #eee; margin: 25px 0; }

.stats-list { display: flex; flex-direction: column; gap: 12px; margin: 20px 0; }
.stat-item { background: #f9fbfd; padding: 12px; border-radius: 8px; color: #2c3e50; }

.back-link { display: inline-block; margin-top: 25px; color: #42b983; text-decoration: none; font-weight: bold; }
</style>