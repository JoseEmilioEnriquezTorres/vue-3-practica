<template>
  <div class="login-page">
    <div class="container">
      <div class="login-page__content">
        <!-- Logo y título -->
        <div class="login-page__header">
          <div class="login-page__logo">
            <img 
              src="/favicon.ico" 
              alt="Centro Pokémon" 
              class="login-page__logo-img"
            >
            <h1 class="login-page__title">Centro Pokémon</h1>
          </div>
          <p class="login-page__subtitle">
            Inicia sesión para acceder a tu cuenta de entrenador
          </p>
        </div>

         <!-- Formulario de login -->

         <!-- los @ son directivas de vue para manejar eventos-->
         <!-- prevent es una directiva de vue para prevenir el comportamiento por defecto del evento-->
         <!-- handleSubmit es una función que se ejecuta cuando se envía el formulario-->

         <form class="pokemon-form pokemon-form--login" @submit.prevent="handleSubmit">
          <!-- Mensajes de error/éxito -->

          <!-- los v-if son directivas de vue para mostrar o ocultar elementos según una condición-->
          <div v-if="errorMessage" class="pokemon-form__error">
            {{ errorMessage }}
          </div>

          <div v-if="successMessage" class="pokemon-form__success">
            {{ successMessage }}
          </div>

          <!-- Campos del formulario -->
          <div class="pokemon-form__body">

            <!-- aqui usamos el custom component que creamos en el archivo Input.vue-->
            <!-- v-model es una directiva de vue para vincular el valor del input al estado formData.email-->
            <!-- type es una directiva de vue para definir el tipo de input-->
            <!-- label es una directiva de vue para definir el label del input-->
            <!-- placeholder es una directiva de vue para definir el placeholder del input-->
            <!-- :error es una directiva de vue para definir el error del input-->
            <!-- :disabled es una directiva de vue para deshabilitar el input-->
            <!-- required es una directiva de vue para definir si el input es requerido-->
            <Input
              v-model="formData.email"
              type="email"
              label="Correo Electrónico"
              placeholder="tu@email.com"
              :error="errors.email"
              :disabled="isLoading"
              required
              full-width
            />

            <!-- aqui usamos el custom component que creamos en el archivo Input.vue-->
            <!-- v-model es una directiva de vue para vincular el valor del input al estado formData.password-->
            <!-- type es una directiva de vue para definir el tipo de input-->
            <!-- label es una directiva de vue para definir el label del input-->
            <!-- placeholder es una directiva de vue para definir el placeholder del input-->
            <!-- :error es una directiva de vue para definir el error del input-->
            <!-- :disabled es una directiva de vue para deshabilitar el input-->
            <!-- required es una directiva de vue para definir si el input es requerido-->

            <Input
              v-model="formData.password"
              type="password"
              label="Contraseña"
              placeholder="Tu contraseña"
              :error="errors.password"
              :disabled="isLoading"
              required
              full-width
            />

            <!-- Recordar sesión -->
            <div class="pokemon-form__group pokemon-form__group--horizontal">

              <!-- aqui usamos el input nativo de html-->
              <!-- id es una directiva de vue para definir el id del input-->
              <!-- v-model es una directiva de vue para vincular el valor del input al estado formData.rememberMe-->
              <!-- type es una directiva de vue para definir el tipo de input-->
              <!-- class es una directiva de vue para definir el class del input-->
              <!-- :disabled es una directiva de vue para deshabilitar el input-->
              <!-- required es una directiva de vue para definir si el input es requerido-->
              <!-- full-width es una directiva de vue para aplicar un full-width al input-->
              <input
                id="remember"
                v-model="formData.rememberMe"
                type="checkbox"
                class="pokemon-form__checkbox"
                :disabled="isLoading"
              >
              <label for="remember" class="pokemon-form__checkbox-label">
                Recordar mi sesión
              </label>
            </div>
          </div>

          <!-- Acciones del formulario -->
          <div class="pokemon-form__actions">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              :disabled="isLoading"
              full-width
              class="pokemon-form__button"
            >
              <span v-if="isLoading" class="pokemon-form__spinner"></span>
              {{ isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
            </Button>

            
          </div>

          <!-- Enlaces adicionales -->
          <div class="pokemon-form__links">
            <!-- @click.prevent es una directiva de vue para prevenir el comportamiento por defecto del evento-->
            <!-- handleForgotPassword es una función que se ejecuta cuando se hace clic en el enlace-->
            <a href="#" class="pokemon-form__link" @click.prevent="handleForgotPassword">
              ¿Olvidaste tu contraseña?
            </a>
          </div>
        </form>

        
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

/*
tanto ref como reactive sirven para crear datos reactivos, pero se usan en 
contextos diferentes y tienen comportamientos distintos.

Usa ref cuando...,                  Usa reactive cuando...
Sea un valor simple,                Sea un objeto complejo
Reemplaces todo el valor,           Modifiques propiedades
Quieras claridad con .value,        Quieras código más limpio
*/

import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'
import { ROUTES, ERROR_MESSAGES, SUCCESS_MESSAGES, VALIDATION_RULES } from '@/constants'
import { AuthService } from '@/services/auth.service' // Servicio de autenticación

const router = useRouter() // useRouter es una función de vue-router para navegar entre las rutas

// Estado del formulario
const formData = reactive({
  email: '',
  password: '',
  rememberMe: false
})

// Estado de la aplicación
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

// Errores de validación
const errors = reactive({
  email: '',
  password: ''
})

// Validación del formulario
const validateForm = () => {
  let isValid = true
  
  // Limpiar errores anteriores
  errors.email = ''
  errors.password = ''
  errorMessage.value = ''

  // Validar email
  if (!formData.email) {
    errors.email = ERROR_MESSAGES.REQUIRED_FIELD
    isValid = false
  } else if (!VALIDATION_RULES.EMAIL_REGEX.test(formData.email)) {
    errors.email = ERROR_MESSAGES.INVALID_EMAIL
    isValid = false
  }

  // Validar contraseña
  if (!formData.password) {
    errors.password = ERROR_MESSAGES.REQUIRED_FIELD
    isValid = false
  } else if (formData.password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) {
    errors.password = ERROR_MESSAGES.PASSWORD_TOO_SHORT
    isValid = false
  }

  return isValid
}

// Simulación de login (en una app real, esto sería una llamada a la API)
const simulateLogin = async (email: string, password: string) => {
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // Simular credenciales válidas
  const validCredentials = [
    { email: 'ash@pokemon.com', password: 'pikachu123' },
    { email: 'misty@pokemon.com', password: 'starmie123' },
    { email: 'brock@pokemon.com', password: 'onix123' },
    { email: 'admin@centropokemon.com', password: 'admin123' }
  ]
  
  const isValid = validCredentials.some(
    cred => cred.email === email && cred.password === password
  )
  
  if (!isValid) {
    throw new Error(ERROR_MESSAGES.LOGIN_FAILED)
  }
  
  return {
    id: 1,
    name: 'Ash Ketchum',
    email: email,
    avatar: 'https://via.placeholder.com/100',
    region: 'Kanto'
  }
}

// Manejo del envío del formulario
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  isLoading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    // Usar el servicio de autenticación real
    const authResponse = await AuthService.login({
      email: formData.email,
      password: formData.password
    })
    
    // Guardar preferencia de recordar
    if (formData.rememberMe) {
      localStorage.setItem('pokemon_remember', 'true')
    }
    
    successMessage.value = `¡Bienvenido ${authResponse.usuario.nombre}!`
    
    // Redirigir según el rol del usuario
    setTimeout(() => {
      if (authResponse.usuario.rol === 'admin') {
        router.push('/admin/dashboard')
      } else if (authResponse.usuario.rol === 'entrenador') {
        router.push('/entrenador/dashboard')
      } else {
        router.push('/dashboard')
      }
    }, 1000)
    
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : ERROR_MESSAGES.UNKNOWN_ERROR
  } finally {
    isLoading.value = false
  }
}


const handleForgotPassword = () => {
  // En una app real, esto abriría un modal o redirigiría a una página de recuperación
  alert('Funcionalidad de recuperación de contraseña próximamente disponible')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: var(--gradient-primary);
  display: flex;
  align-items: center;
  padding: var(--spacing-xl) 0;
}

.login-page__content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.login-page__header {
  text-align: center;
  color: var(--text-white);
}

.login-page__logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.login-page__logo-img {
  width: 60px;
  height: 60px;
  border-radius: var(--border-radius-full);
  background: var(--bg-white);
  padding: var(--spacing-sm);
}

.login-page__title {
  font-size: var(--font-size-4xl);
  font-weight: 800;
  color: var(--pokemon-yellow);
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  margin: 0;
}

.login-page__subtitle {
  font-size: var(--font-size-lg);
  opacity: 0.9;
  margin: 0;
}

.login-page__info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.login-page__info-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.login-page__info-content {
  color: var(--text-white);
}

.login-page__info-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  margin-bottom: var(--spacing-md);
  color: var(--pokemon-yellow);
}

.login-page__info-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.login-page__info-list li {
  padding: var(--spacing-sm) 0;
  font-size: var(--font-size-base);
  opacity: 0.9;
}

/* Estilos del formulario */
.pokemon-form__checkbox {
  width: 18px;
  height: 18px;
  accent-color: var(--pokemon-blue);
}

.pokemon-form__checkbox-label {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  cursor: pointer;
  user-select: none;
}

.pokemon-form__button {
  position: relative;
  min-height: 48px;
}

.pokemon-form__spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: var(--spacing-sm);
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Formulario de login específico */
.pokemon-form--login {
  max-width: 700px;
  width: 100%;
}

/* Responsive */
@media (max-width: 768px) {
  .login-page__content {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
    padding: 0 var(--spacing-md);
  }

  .login-page__header {
    order: 2;
  }

  .pokemon-form {
    order: 1;
  }

  .pokemon-form--login {
    max-width: 100%;
  }

  .login-page__title {
    font-size: var(--font-size-3xl);
  }

  .login-page__subtitle {
    font-size: var(--font-size-base);
  }
}
</style>
