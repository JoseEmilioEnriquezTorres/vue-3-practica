<template>
  <!-- Componente Button reutilizable con diferentes variantes y tamaños -->
  
   <!-- :class es una directiva de vue para aplicar clases dinámicamente -->
  <!-- :disabled es una directiva de vue para deshabilitar el botón -->
   <!-- @click es una directiva de vue para manejar eventos de click -->
  <button 
    :class="buttonClasses"    
    :disabled="props.disabled" 
    @click="emit('click', $event)" 
  >
    <!-- slot es un componente de vue para insertar contenido personalizado -->
    <slot />
  </button>
</template>

<script setup lang="ts">
// computed es una función de vue para crear propiedades computadas reactivas
import { computed } from 'vue'

// Interface que define las propiedades que puede recibir el componente
interface Props {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'outline' // Variante visual del botón
  size?: 'sm' | 'md' | 'lg' // Tamaño del botón
  disabled?: boolean // Si el botón está deshabilitado
  fullWidth?: boolean // Si el botón ocupa todo el ancho disponible
}

// Interface que define los eventos que puede emitir el componente
interface Emits {
  (e: 'click', event: MouseEvent): void // Evento de click con el evento del mouse
}

// defineProps define las propiedades del componente con valores por defecto
const props = withDefaults(defineProps<Props>(), {
  variant: 'primary', // Valor por defecto: primary
  size: 'md', // Valor por defecto: md
  disabled: false, // Valor por defecto: false
  fullWidth: false // Valor por defecto: false
})

// defineEmits define los eventos que puede emitir el componente
const emit = defineEmits<Emits>()

// computed crea una propiedad reactiva que se recalcula cuando cambian las dependencias
// buttonClasses genera las clases CSS dinámicamente basadas en las props
const buttonClasses = computed(() => [
  'pokemon-button', // Clase base del botón
  `pokemon-button--${props.variant}`, // Clase para la variante (ej: pokemon-button--primary)
  `pokemon-button--${props.size}`, // Clase para el tamaño (ej: pokemon-button--md)
  {
    // Clases condicionales que se aplican solo si la condición es true
    'pokemon-button--full-width': props.fullWidth, // Se aplica si fullWidth es true
    'pokemon-button--disabled': props.disabled // Se aplica si disabled es true
  }
])
</script>

<style scoped>
/* Estilos base del botón */
.pokemon-button {
  display: inline-flex; /* Flexbox para centrar contenido */
  align-items: center; /* Centrar verticalmente */
  justify-content: center; /* Centrar horizontalmente */
  border: none; /* Sin borde por defecto */
  border-radius: var(--border-radius-md); /* Bordes redondeados */
  font-family: var(--font-family-primary); /* Fuente principal */
  font-weight: 600; /* Peso de la fuente */
  text-decoration: none; /* Sin decoración de texto */
  cursor: pointer; /* Cursor de puntero */
  transition: all var(--transition-fast); /* Transición suave */
  position: relative; /* Posición relativa para efectos */
  overflow: hidden; /* Ocultar contenido que se desborde */
}

/* Estilos cuando el botón está deshabilitado */
.pokemon-button:disabled {
  opacity: 0.6; /* Reducir opacidad */
  cursor: not-allowed; /* Cursor de no permitido */
}

/* Variantes de color del botón */
.pokemon-button--primary {
  background: var(--gradient-primary); /* Fondo con gradiente primario */
  color: var(--text-white); /* Texto blanco */
  box-shadow: var(--shadow-md); /* Sombra media */
}

.pokemon-button--primary:hover:not(:disabled) {
  transform: translateY(-2px); /* Elevar el botón */
  box-shadow: var(--shadow-lg); /* Sombra más grande */
}

.pokemon-button--secondary {
  background: var(--gradient-secondary); /* Fondo con gradiente secundario */
  color: var(--text-white); /* Texto blanco */
  box-shadow: var(--shadow-md); /* Sombra media */
}

.pokemon-button--secondary:hover:not(:disabled) {
  transform: translateY(-2px); /* Elevar el botón */
  box-shadow: var(--shadow-lg); /* Sombra más grande */
}

.pokemon-button--success {
  background: var(--gradient-success); /* Fondo con gradiente de éxito */
  color: var(--text-white); /* Texto blanco */
  box-shadow: var(--shadow-md); /* Sombra media */
}

.pokemon-button--success:hover:not(:disabled) {
  transform: translateY(-2px); /* Elevar el botón */
  box-shadow: var(--shadow-lg); /* Sombra más grande */
}

.pokemon-button--danger {
  background: var(--pokemon-red); /* Fondo rojo Pokémon */
  color: var(--text-white); /* Texto blanco */
  box-shadow: var(--shadow-md); /* Sombra media */
}

.pokemon-button--danger:hover:not(:disabled) {
  transform: translateY(-2px); /* Elevar el botón */
  box-shadow: var(--shadow-lg); /* Sombra más grande */
}

.pokemon-button--outline {
  background: transparent; /* Fondo transparente */
  color: var(--pokemon-red); /* Texto rojo */
  border: 2px solid var(--pokemon-red); /* Borde rojo */
  box-shadow: none; /* Sin sombra */
}

.pokemon-button--outline:hover:not(:disabled) {
  background: var(--pokemon-red); /* Fondo rojo al hacer hover */
  color: var(--text-white); /* Texto blanco al hacer hover */
  transform: translateY(-2px); /* Elevar el botón */
}

/* Tamaños del botón */
.pokemon-button--sm {
  padding: var(--spacing-sm) var(--spacing-md); /* Padding pequeño */
  font-size: var(--font-size-sm); /* Tamaño de fuente pequeño */
  min-height: 32px; /* Altura mínima */
}

.pokemon-button--md {
  padding: var(--spacing-md) var(--spacing-lg); /* Padding medio */
  font-size: var(--font-size-base); /* Tamaño de fuente base */
  min-height: 40px; /* Altura mínima */
}

.pokemon-button--lg {
  padding: var(--spacing-lg) var(--spacing-xl); /* Padding grande */
  font-size: var(--font-size-lg); /* Tamaño de fuente grande */
  min-height: 48px; /* Altura mínima */
}

/* Botón de ancho completo */
.pokemon-button--full-width {
  width: 100%; /* Ocupar todo el ancho disponible */
}
</style>
