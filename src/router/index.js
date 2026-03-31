import { createRouter, createWebHistory } from 'vue-router';
import store from '../store';
import HomeView from '../views/HomeView.vue';
import LoginView from '../views/LoginView.vue';
import FavoritosView from '../views/FavoritosView.vue';
import DetailView from '../views/DetailView.vue'; // IMPORTANTE: Importar el detalle

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/login', name: 'Login', component: LoginView },
  { 
    path: '/favoritos', 
    name: 'Favoritos', 
    component: FavoritosView,
    meta: { requiresAuth: true } 
  },
  // ESTA ES LA RUTA QUE FALTA PARA QUE SE VEA EL DETALLE
  { path: '/lugar/:id', name: 'Detail', component: DetailView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !store.state.isAuthenticated) {
    next('/login');
  } else {
    next();
  }
});

export default router;