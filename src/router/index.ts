import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
// Importar las nuevas vistas por módulos
import AdminDashboardView from '@/views/admin/AdminDashboardView.vue'
import EntrenadorDashboardView from '@/views/entrenador/EntrenadorDashboardView.vue'
import { ROUTES } from '@/constants'
import { AuthService } from '@/services/auth.service'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: ROUTES.HOME,
      name: 'home',
      component: HomeView
    },
    {
      path: ROUTES.LOGIN,
      name: 'login',
      component: LoginView
    },
    // Rutas para administradores
    {
      path: '/admin/dashboard',
      name: 'admin-dashboard',
      component: AdminDashboardView,
      meta: { requiresAuth: true, role: 'admin' } // Meta para proteger la ruta
    },
    // Rutas para entrenadores
    {
      path: '/entrenador/dashboard',
      name: 'entrenador-dashboard',
      component: EntrenadorDashboardView,
      meta: { requiresAuth: true, role: 'entrenador' } // Meta para proteger la ruta
    },
    // Ruta por defecto después del login
    {
      path: '/dashboard',
      name: 'dashboard',
      redirect: () => {
        // Redirigir según el rol del usuario
        if (AuthService.isAdmin()) {
          return '/admin/dashboard'
        } else if (AuthService.isEntrenador()) {
          return '/entrenador/dashboard'
        } else {
          return '/login'
        }
      }
    }
  ],
})

// Guard de navegación para proteger rutas
router.beforeEach((to, from, next) => {
  // Verificar si la ruta requiere autenticación
  if (to.meta.requiresAuth) {
    // Verificar si el usuario está autenticado
    if (!AuthService.isAuthenticated()) {
      // Redirigir al login si no está autenticado
      next('/login')
      return
    }
    
    // Verificar rol si es necesario
    if (to.meta.role) {
      const userRole = AuthService.getCurrentUser()?.rol
      if (userRole !== to.meta.role) {
        // Redirigir al dashboard apropiado según el rol
        if (userRole === 'admin') {
          next('/admin/dashboard')
        } else if (userRole === 'entrenador') {
          next('/entrenador/dashboard')
        } else {
          next('/login')
        }
        return
      }
    }
  }
  
  // Continuar con la navegación
  next()
})

export default router
