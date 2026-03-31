import { createStore } from 'vuex'
import axios from 'axios'

export default createStore({
  state: {
    usuario: null,
    isAuthenticated: false,
    lugares: [],
    favoritos: [],
    loading: false,
    error: null
  },
  mutations: {
    SET_USER(state, user) {
      state.usuario = user
      state.isAuthenticated = true
    },
    LOGOUT(state) {
      state.usuario = null
      state.isAuthenticated = false
      state.favoritos = []
    },
    SET_LUGARES(state, data) { state.lugares = data },
    SET_LOADING(state, val) { state.loading = val },
    SET_ERROR(state, msg) { state.error = msg },
    TOGGLE_FAVORITO(state, lugar) {
      const index = state.favoritos.findIndex(f => f.id === lugar.id)
      if (index > -1) state.favoritos.splice(index, 1)
      else state.favoritos.push(lugar)
    }
  },
  actions: {
    async login({ commit }, credenciales) {
      if (credenciales.email === 'admin@limache.cl' && credenciales.password === '1234') {
        commit('SET_USER', { nombre: 'Dan' })
        return true
      }
      return false
    },
    async fetchClimaReal({ commit }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null) // Limpiamos errores previos
      try {
        // Usamos una URL de Open-Meteo más directa para evitar errores de conexión
        const url = "https://api.open-meteo.com/v1/forecast?latitude=-33.01,-32.99,-33.00,-33.02,-33.05&longitude=-71.26,-71.18,-71.28,-71.22,-71.20&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto";
        
        const response = await axios.get(url)
        const nombres = ['Limache Viejo', 'Olmué', 'San Francisco', 'Quebrada Escobares', 'Los Laureles']
        
        // Mapeo seguro de los datos
        const dataTransformada = response.data.map((item, index) => ({
          id: index + 1,
          nombre: nombres[index],
          actual: item.current_weather.temperature,
          stats: {
            max: item.daily.temperature_2m_max[0],
            min: item.daily.temperature_2m_min[0],
            prom: ((item.daily.temperature_2m_max[0] + item.daily.temperature_2m_min[0]) / 2).toFixed(1)
          }
        }))
        
        commit('SET_LUGARES', dataTransformada)
      } catch (err) {
        // Es el mensaje que se ve en pantalla
        commit('SET_ERROR', "Error al conectar con la API de clima. Revisa tu conexión.")
        console.error("Detalle del error:", err)
      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
})