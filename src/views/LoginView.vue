<template>
  <div class="card login-container">
    <h2>Iniciar Sesión</h2>
    <form @submit.prevent="handleLogin">
      <input v-model="email" type="email" placeholder="Correo (admin@limache.cl)" required />
      <input v-model="password" type="password" placeholder="Contraseña (1234)" required />
      <button type="submit">Ingresar</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')
const store = useStore()
const router = useRouter()

const handleLogin = async () => {
  const success = await store.dispatch('login', { email: email.value, password: password.value })
  if (success) {
    router.push('/') // Éxito: redirige al Home 
  } else {
    error.value = "Usuario o contraseña incorrectos" // Error: muestra mensaje 
  }
}
</script>

<style scoped>
.error { color: red; margin-top: 10px; }
.login-container { max-width: 400px; margin: auto; }
</style>