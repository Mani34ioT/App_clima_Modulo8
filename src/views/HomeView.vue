<template>
  <div class="home-container">
    <h1 class="main-title">App de Clima - Limache</h1>

    <div v-if="alertaClimatica" class="alert-box">
      <span class="alert-icon">⚠️</span>
      <div class="alert-text">
        <strong>Aviso Meteorológico:</strong> {{ alertaClimatica }}
      </div>
    </div>

    <div v-if="loading" class="status-msg">
      <div class="spinner"></div>
      Actualizando datos en tiempo real...
    </div>
    
    <div v-if="error" class="error-msg-box">
      {{ error }}
    </div>

    <div v-if="!loading && !error" class="weather-grid">
      <WeatherCard 
        v-for="lugar in lugares" 
        :key="lugar.id" 
        :lugar="lugar" 
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import WeatherCard from '../components/WeatherCard.vue'

const store = useStore()

// Al montar el componente, se dispara la acción de Vuex para traer la API en tiempo real
onMounted(() => {
  store.dispatch('fetchClimaReal')
})

// Conexión con el estado global de Vuex 
const lugares = computed(() => store.state.lugares)
const loading = computed(() => store.state.loading)
const error = computed(() => store.state.error)

/**
 * LÓGICA DE ALERTA CLIMÁTICA
 * Si la temperatura actual en cualquier zona supera los 25°C, 
 * se genera automáticamente una alerta de calor.
 */
const alertaClimatica = computed(() => {
  if (!lugares.value.length) return null
  
  const hayCalor = lugares.value.some(l => l.actual > 25)
  
  if (hayCalor) {
    return "Se detectan temperaturas elevadas en la zona de Limache. ¡Recuerda hidratarte!"
  }
  return null
})
</script>

<style scoped>
/* Contenedor principal con fondo suave */
.home-container { 
  padding: 40px 5%; 
  text-align: center; 
  background: #f8f9fa; 
  min-height: 100vh; 
}

.main-title { 
  font-size: 2.8rem; 
  color: #2c3e50; 
  margin-bottom: 40px; 
  font-weight: 800;
}

/* Estilo de la Alerta */
.alert-box {
  background: #fff3cd;
  color: #856404;
  padding: 15px 30px;
  border-radius: 12px;
  border: 1px solid #ffeeba;
  margin-bottom: 35px;
  display: inline-flex;
  align-items: center;
  gap: 15px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.alert-icon { font-size: 1.5rem; }
.alert-text { text-align: left; font-size: 1rem; }

/* Grid responsiva para las tarjetas  */
.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  justify-items: center;
  max-width: 1250px;
  margin: 0 auto;
}

/* Estados de carga y error */
.status-msg { 
  color: #42b983; 
  font-size: 1.2rem; 
  font-weight: bold; 
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.error-msg-box { 
  color: #e74c3c; 
  background: #fadbd8;
  padding: 15px;
  border-radius: 8px;
  display: inline-block;
  font-weight: bold;
}

/* Spinner de carga simple */
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>