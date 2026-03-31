<template>
  <div id="app-wrapper">
    <header class="main-navbar">
      <div class="nav-content">
        <div class="nav-links">
          <router-link to="/" class="link">Inicio</router-link>
          <router-link v-if="isAuthenticated" to="/favoritos" class="link">⭐ Favoritos</router-link>
        </div>
        
        <div class="auth-section">
          <div v-if="isAuthenticated" class="user-pill">
            <span>👤 {{ usuario?.nombre }}</span>
            <button @click="handleLogout" class="btn-logout">Salir</button>
          </div>
          <router-link v-else to="/login" class="btn-login">Ingresar</router-link>
        </div>
      </div>
    </header>

    <main class="main-container">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

const store = useStore()
const router = useRouter()

const isAuthenticated = computed(() => store.state.isAuthenticated)
const usuario = computed(() => store.state.usuario)

const handleLogout = () => {
  store.commit('LOGOUT')
  router.push('/login')
}
</script>

<style>
/* Estilos globales para que todo se vea bien */
body { margin: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f0f4f8; }

.main-navbar { background: white; padding: 15px 5%; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
.nav-content { display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto; }

.link { text-decoration: none; color: #2c3e50; font-weight: 600; margin-right: 25px; }
.link:hover { color: #42b983; }

.user-pill { display: flex; align-items: center; gap: 15px; background: #eef2f7; padding: 5px 15px; border-radius: 20px; }
.btn-logout { background: #ff4757; color: white; border: none; padding: 5px 12px; border-radius: 15px; cursor: pointer; }
.btn-login { background: #42b983; color: white; text-decoration: none; padding: 8px 20px; border-radius: 20px; font-weight: bold; }
</style>