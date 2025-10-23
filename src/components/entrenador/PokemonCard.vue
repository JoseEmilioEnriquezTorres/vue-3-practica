<template>
  <!-- Componente de tarjeta para mostrar un Pokémon individual -->
  <!-- Este componente encapsula la lógica de mostrar un Pokémon -->
  <Card 
    variant="elevated"
    hover
    class="pokemon-card"
    :class="{ 
      'favorite': pokemon.favorito,
      'inactive': !pokemon.activo 
    }"
  >
    <!-- Header del card con imagen y badges -->
    <template #header>
      <div class="pokemon-header">
        <div class="pokemon-image">
          <img :src="pokemon.imagen" :alt="pokemon.nombre" />
        </div>
        <div class="pokemon-badges">
          <!-- Badge de favorito -->
          <span 
            v-if="pokemon.favorito" 
            class="favorite-badge"
            title="Pokémon Favorito"
          >
            ❤️
          </span>
          <!-- Badge de nivel -->
          <span class="level-badge">
            Nv.{{ pokemon.nivel }}
          </span>
          <!-- Badge de estado -->
          <span 
            :class="['status-badge', pokemon.activo ? 'active' : 'inactive']"
            :title="pokemon.activo ? 'Activo' : 'Inactivo'"
          >
            {{ pokemon.activo ? '🟢' : '🔴' }}
          </span>
        </div>
      </div>
    </template>

    <!-- Contenido del card -->
    <div class="pokemon-content">
      <!-- Nombre y número del Pokémon -->
      <div class="pokemon-title">
        <h3 class="pokemon-name">{{ pokemon.nombre }}</h3>
        <p class="pokemon-number">#{{ pokemon.numero }}</p>
      </div>
      
      <!-- Tipos del Pokémon -->
      <div class="pokemon-types">
        <span 
          v-for="tipo in pokemon.tipo" 
          :key="tipo"
          :class="['type-badge', `type-${tipo.toLowerCase()}`]"
        >
          {{ tipo }}
        </span>
      </div>

      <!-- Estadísticas principales -->
      <div class="pokemon-stats">
        <div class="stat-row">
          <span class="stat-label">HP:</span>
          <div class="stat-bar">
            <div 
              class="stat-fill hp" 
              :style="{ width: `${calcularPorcentaje(pokemon.hp, 200)}%` }"
            ></div>
          </div>
          <span class="stat-value">{{ pokemon.hp }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">Ataque:</span>
          <div class="stat-bar">
            <div 
              class="stat-fill attack" 
              :style="{ width: `${calcularPorcentaje(pokemon.ataque, 200)}%` }"
            ></div>
          </div>
          <span class="stat-value">{{ pokemon.ataque }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">Defensa:</span>
          <div class="stat-bar">
            <div 
              class="stat-fill defense" 
              :style="{ width: `${calcularPorcentaje(pokemon.defensa, 200)}%` }"
            ></div>
          </div>
          <span class="stat-value">{{ pokemon.defensa }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">Velocidad:</span>
          <div class="stat-bar">
            <div 
              class="stat-fill speed" 
              :style="{ width: `${calcularPorcentaje(pokemon.velocidad, 200)}%` }"
            ></div>
          </div>
          <span class="stat-value">{{ pokemon.velocidad }}</span>
        </div>
      </div>

      <!-- Información adicional -->
      <div class="pokemon-info">
        <div class="info-item">
          <span class="info-label">Experiencia:</span>
          <span class="info-value">{{ pokemon.experiencia }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Capturado:</span>
          <span class="info-value">{{ formatearFecha(pokemon.fechaCaptura) }}</span>
        </div>
      </div>
    </div>

    <!-- Footer del card con acciones -->
    <template #footer>
      <div class="pokemon-actions">
        <!-- Botón para ver detalles -->
        <Button 
          variant="outline" 
          size="sm"
          @click="verDetalles"
          :disabled="!pokemon.activo"
        >
          👁️ Detalles
        </Button>
        
        <!-- Botón para toggle favorito -->
        <Button 
          :variant="pokemon.favorito ? 'danger' : 'secondary'" 
          size="sm"
          @click="toggleFavorito"
          :disabled="!pokemon.activo"
        >
          {{ pokemon.favorito ? '💔' : '❤️' }}
        </Button>
        
        <!-- Botón para entrenar -->
        <Button 
          variant="primary" 
          size="sm"
          @click="entrenarPokemon"
          :disabled="!pokemon.activo || pokemon.nivel >= 100"
        >
          🏋️ Entrenar
        </Button>
        
        <!-- Botón para liberar -->
        <Button 
          variant="danger" 
          size="sm"
          @click="liberarPokemon"
          :disabled="!pokemon.activo"
        >
          🚀 Liberar
        </Button>
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
// Importaciones de Vue
import { computed } from 'vue' // computed para propiedades calculadas
import Button from '@/components/ui/Button.vue' // Componente Button reutilizable
import Card from '@/components/ui/Card.vue' // Componente Card reutilizable

// Importaciones de tipos
import type { PokemonResponse } from '@/types/pokemones.types' // Tipos de Pokémon

// Props del componente (datos que recibe del componente padre)
interface Props {
  pokemon: PokemonResponse // Datos del Pokémon
}

// Emits del componente (eventos que puede emitir al componente padre)
interface Emits {
  (e: 'ver-detalles', pokemon: PokemonResponse): void // Evento para ver detalles
  (e: 'toggle-favorito', pokemon: PokemonResponse): void // Evento para toggle favorito
  (e: 'entrenar', pokemon: PokemonResponse): void // Evento para entrenar
  (e: 'liberar', pokemon: PokemonResponse): void // Evento para liberar
}

// Definir props y emits
const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Propiedades computadas
const pokemon = computed(() => props.pokemon) // Acceso directo al Pokémon

// Métodos del componente
const verDetalles = () => {
  // Emitir evento al componente padre
  emit('ver-detalles', pokemon.value)
}

const toggleFavorito = () => {
  // Emitir evento al componente padre
  emit('toggle-favorito', pokemon.value)
}

const entrenarPokemon = () => {
  // Emitir evento al componente padre
  emit('entrenar', pokemon.value)
}

const liberarPokemon = () => {
  // Confirmar liberación
  if (confirm(`¿Estás seguro de liberar a ${pokemon.value.nombre}? Esta acción no se puede deshacer.`)) {
    // Emitir evento al componente padre
    emit('liberar', pokemon.value)
  }
}

// Métodos utilitarios
const calcularPorcentaje = (valor: number, maximo: number): number => {
  // Calcular porcentaje para las barras de estadísticas
  return Math.min((valor / maximo) * 100, 100)
}

const formatearFecha = (fecha: string): string => {
  // Formatear fecha para mostrar
  return new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<style scoped>
/* Estilos del componente de tarjeta de Pokémon */
.pokemon-card {
  transition: all var(--transition-normal);
  position: relative;
}

.pokemon-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.pokemon-card.favorite {
  border: 2px solid var(--pokemon-red);
}

.pokemon-card.inactive {
  opacity: 0.6;
  filter: grayscale(50%);
}

/* Header del card */
.pokemon-header {
  position: relative;
  text-align: center;
  padding: var(--spacing-md);
  background: linear-gradient(135deg, var(--bg-light), var(--bg-white));
}

.pokemon-image img {
  width: 100px;
  height: 100px;
  object-fit: contain;
  transition: transform var(--transition-normal);
}

.pokemon-card:hover .pokemon-image img {
  transform: scale(1.1);
}

.pokemon-badges {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.favorite-badge {
  font-size: 1.2rem;
  animation: heartbeat 2s infinite;
}

@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.level-badge {
  background: var(--pokemon-yellow);
  color: var(--text-primary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 600;
}

.status-badge {
  padding: var(--spacing-xs);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-sm);
}

.status-badge.active {
  background: var(--pokemon-green);
}

.status-badge.inactive {
  background: var(--text-secondary);
}

/* Contenido del card */
.pokemon-content {
  padding: var(--spacing-md);
}

.pokemon-title {
  text-align: center;
  margin-bottom: var(--spacing-md);
}

.pokemon-name {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 var(--spacing-xs) 0;
}

.pokemon-number {
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  margin: 0;
}

.pokemon-types {
  display: flex;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-md);
  flex-wrap: wrap;
  justify-content: center;
}

.type-badge {
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--text-white);
  text-transform: uppercase;
}

/* Colores de tipos */
.type-fuego { background: #ff6b35; }
.type-agua { background: #4a90e2; }
.type-planta { background: #7ed321; }
.type-eléctrico { background: #f5a623; }
.type-psíquico { background: #9013fe; }
.type-volador { background: #50e3c2; }
.type-roca { background: #8b4513; }
.type-tierra { background: #d2691e; }
.type-dragón { background: #4a148c; }
.type-normal { background: #9e9e9e; }

/* Estadísticas */
.pokemon-stats {
  margin-bottom: var(--spacing-md);
}

.stat-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}

.stat-label {
  font-size: var(--font-size-sm);
  font-weight: 600;
  min-width: 60px;
  color: var(--text-primary);
}

.stat-bar {
  flex: 1;
  height: 8px;
  background: var(--bg-light);
  border-radius: var(--border-radius-sm);
  overflow: hidden;
  position: relative;
}

.stat-fill {
  height: 100%;
  border-radius: var(--border-radius-sm);
  transition: width var(--transition-normal);
}

.stat-fill.hp { background: linear-gradient(90deg, #ff6b35, #ff8c42); }
.stat-fill.attack { background: linear-gradient(90deg, #f5a623, #ffb347); }
.stat-fill.defense { background: linear-gradient(90deg, #4a90e2, #6bb6ff); }
.stat-fill.speed { background: linear-gradient(90deg, #7ed321, #9ee542); }

.stat-value {
  font-size: var(--font-size-sm);
  font-weight: 600;
  min-width: 30px;
  text-align: right;
  color: var(--text-primary);
}

/* Información adicional */
.pokemon-info {
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-sm);
  background: var(--bg-light);
  border-radius: var(--border-radius-sm);
}

.info-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-xs);
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  font-weight: 500;
}

.info-value {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  font-weight: 600;
}

/* Acciones */
.pokemon-actions {
  display: flex;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
  justify-content: center;
}

/* Responsive */
@media (max-width: 480px) {
  .pokemon-actions {
    flex-direction: column;
  }
  
  .pokemon-actions Button {
    width: 100%;
  }
  
  .stat-row {
    flex-direction: column;
    align-items: stretch;
    gap: var(--spacing-xs);
  }
  
  .stat-label {
    min-width: auto;
    text-align: center;
  }
  
  .stat-bar {
    order: 1;
  }
  
  .stat-value {
    order: 2;
    text-align: center;
  }
}
</style>
