<template>
  <!-- Vista del Dashboard para Entrenadores -->
  <!-- Esta vista muestra los Pokémon capturados por el entrenador logueado -->
  <div class="entrenador-dashboard">
    <!-- Header del dashboard -->
    <div class="dashboard-header">
      <h1 class="dashboard-title">
        🎒 Mi Pokédex - {{ usuarioActual?.nombre }} {{ usuarioActual?.apellido }}
      </h1>
      <p class="dashboard-subtitle">
        Gestiona tus Pokémon capturados y mejora sus habilidades
      </p>
    </div>

    <!-- Estadísticas del entrenador -->
    <section class="stats-section">
      <h2 class="section-title">📊 Mis Estadísticas</h2>
      <div class="stats-grid">
        <!-- Card de estadística: Total de Pokémon -->
        <Card variant="elevated" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">⚡</div>
            <div class="stat-info">
              <div class="stat-number">{{ totalPokemones }}</div>
              <div class="stat-label">Pokémon Capturados</div>
            </div>
          </div>
        </Card>

        <!-- Card de estadística: Nivel promedio -->
        <Card variant="elevated" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">📈</div>
            <div class="stat-info">
              <div class="stat-number">{{ nivelPromedio }}</div>
              <div class="stat-label">Nivel Promedio</div>
            </div>
          </div>
        </Card>

        <!-- Card de estadística: Pokémon favoritos -->
        <Card variant="elevated" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">❤️</div>
            <div class="stat-info">
              <div class="stat-number">{{ pokemonesFavoritos }}</div>
              <div class="stat-label">Favoritos</div>
            </div>
          </div>
        </Card>

        <!-- Card de estadística: Tipos únicos -->
        <Card variant="elevated" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">🎨</div>
            <div class="stat-info">
              <div class="stat-number">{{ tiposUnicos }}</div>
              <div class="stat-label">Tipos Diferentes</div>
            </div>
          </div>
        </Card>
      </div>
    </section>

    <!-- Filtros y búsqueda -->
    <section class="filters-section">
      <div class="filters-header">
        <h2 class="section-title">🔍 Mis Pokémon</h2>
        <div class="filters-controls">
          <!-- Input de búsqueda -->
          <Input
            v-model="busqueda"
            placeholder="Buscar Pokémon..."
            class="search-input"
          />
          <!-- Selector de tipo -->
          <select v-model="tipoFiltro" class="type-select">
            <option value="">Todos los tipos</option>
            <option 
              v-for="tipo in tiposDisponibles" 
              :key="tipo"
              :value="tipo"
            >
              {{ tipo }}
            </option>
          </select>
          <!-- Botón para capturar nuevo Pokémon -->
          <Button 
            variant="primary" 
            size="md"
            @click="capturarPokemon"
          >
            ➕ Capturar Pokémon
          </Button>
        </div>
      </div>
    </section>

    <!-- Grid de Pokémon -->
    <section class="pokemon-section">
      <!-- Estado de carga -->
      <div v-if="loading" class="loading-state">
        <div class="loading-spinner">🔄</div>
        <p>Cargando tus Pokémon...</p>
      </div>

      <!-- Mensaje cuando no hay Pokémon -->
      <div v-else-if="pokemonesFiltrados.length === 0" class="empty-state">
        <div class="empty-icon">🎣</div>
        <h3>¡No tienes Pokémon aún!</h3>
        <p>Comienza tu aventura capturando tu primer Pokémon</p>
        <Button variant="primary" size="lg" @click="capturarPokemon">
          🎯 Ir a Capturar
        </Button>
      </div>

      <!-- Grid de Pokémon -->
      <div v-else class="pokemon-grid">
        <Card 
          v-for="pokemon in pokemonesFiltrados" 
          :key="pokemon.id"
          variant="elevated"
          hover
          class="pokemon-card"
          :class="{ 'favorite': pokemon.favorito }"
        >
          <!-- Header del card con imagen -->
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
              </div>
            </div>
          </template>

          <!-- Contenido del card -->
          <div class="pokemon-content">
            <h3 class="pokemon-name">{{ pokemon.nombre }}</h3>
            <p class="pokemon-number">#{{ pokemon.numero }}</p>
            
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

            <!-- Estadísticas -->
            <div class="pokemon-stats">
              <div class="stat-row">
                <span class="stat-label">HP:</span>
                <div class="stat-bar">
                  <div 
                    class="stat-fill hp" 
                    :style="{ width: `${(pokemon.hp / 200) * 100}%` }"
                  ></div>
                </div>
                <span class="stat-value">{{ pokemon.hp }}</span>
              </div>
              <div class="stat-row">
                <span class="stat-label">Ataque:</span>
                <div class="stat-bar">
                  <div 
                    class="stat-fill attack" 
                    :style="{ width: `${(pokemon.ataque / 200) * 100}%` }"
                  ></div>
                </div>
                <span class="stat-value">{{ pokemon.ataque }}</span>
              </div>
              <div class="stat-row">
                <span class="stat-label">Defensa:</span>
                <div class="stat-bar">
                  <div 
                    class="stat-fill defense" 
                    :style="{ width: `${(pokemon.defensa / 200) * 100}%` }"
                  ></div>
                </div>
                <span class="stat-value">{{ pokemon.defensa }}</span>
              </div>
            </div>

            <!-- Fecha de captura -->
            <p class="capture-date">
              Capturado: {{ formatearFecha(pokemon.fechaCaptura) }}
            </p>
          </div>

          <!-- Footer del card con acciones -->
          <template #footer>
            <div class="pokemon-actions">
              <Button 
                variant="outline" 
                size="sm"
                @click="verDetalles(pokemon)"
              >
                👁️ Ver Detalles
              </Button>
              <Button 
                :variant="pokemon.favorito ? 'danger' : 'secondary'" 
                size="sm"
                @click="toggleFavorito(pokemon)"
              >
                {{ pokemon.favorito ? '💔 Quitar' : '❤️ Favorito' }}
              </Button>
              <Button 
                variant="primary" 
                size="sm"
                @click="entrenarPokemon(pokemon)"
                :disabled="pokemon.nivel >= 100"
              >
                🏋️ Entrenar
              </Button>
            </div>
          </template>
        </Card>
      </div>
    </section>

    <!-- Modal de detalles del Pokémon -->
    <div v-if="showDetailModal" class="modal-overlay" @click="cerrarModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>Detalles de {{ pokemonSeleccionado?.nombre }}</h3>
          <Button variant="danger" size="sm" @click="cerrarModal">
            ❌ Cerrar
          </Button>
        </div>
        <div class="modal-body" v-if="pokemonSeleccionado">
          <div class="pokemon-detail">
            <div class="detail-image">
              <img :src="pokemonSeleccionado.imagen" :alt="pokemonSeleccionado.nombre" />
            </div>
            <div class="detail-info">
              <h4>{{ pokemonSeleccionado.nombre }} #{{ pokemonSeleccionado.numero }}</h4>
              <p class="detail-description">{{ pokemonSeleccionado.descripcion }}</p>
              <div class="detail-types">
                <span 
                  v-for="tipo in pokemonSeleccionado.tipo" 
                  :key="tipo"
                  :class="['type-badge', `type-${tipo.toLowerCase()}`]"
                >
                  {{ tipo }}
                </span>
              </div>
              <div class="detail-stats">
                <h5>Estadísticas:</h5>
                <div class="stats-grid">
                  <div class="stat-item">
                    <span class="stat-name">Nivel:</span>
                    <span class="stat-value">{{ pokemonSeleccionado.nivel }}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-name">Experiencia:</span>
                    <span class="stat-value">{{ pokemonSeleccionado.experiencia }}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-name">HP:</span>
                    <span class="stat-value">{{ pokemonSeleccionado.hp }}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-name">Ataque:</span>
                    <span class="stat-value">{{ pokemonSeleccionado.ataque }}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-name">Defensa:</span>
                    <span class="stat-value">{{ pokemonSeleccionado.defensa }}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-name">Velocidad:</span>
                    <span class="stat-value">{{ pokemonSeleccionado.velocidad }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Importaciones de Vue
import { ref, computed, onMounted } from 'vue' // ref para reactividad, computed para propiedades calculadas, onMounted para ciclo de vida
import { useRouter } from 'vue-router' // useRouter para navegación
import Button from '@/components/ui/Button.vue' // Componente Button reutilizable
import Card from '@/components/ui/Card.vue' // Componente Card reutilizable
import Input from '@/components/ui/Input.vue' // Componente Input reutilizable

// Importaciones de servicios
import { PokemonesService } from '@/services/pokemones.service' // Servicio de Pokémon
import { AuthService } from '@/services/auth.service' // Servicio de autenticación
import type { PokemonResponse } from '@/types/pokemones.types' // Tipos de Pokémon
import type { Usuario } from '@/types/auth.types' // Tipos de usuario

// Router para navegación
const router = useRouter()

// Estados reactivos del componente
const loading = ref(false) // Estado de carga
const pokemones = ref<PokemonResponse[]>([]) // Lista de Pokémon del entrenador
const busqueda = ref('') // Texto de búsqueda
const tipoFiltro = ref('') // Filtro por tipo
const showDetailModal = ref(false) // Mostrar/ocultar modal de detalles
const pokemonSeleccionado = ref<PokemonResponse | null>(null) // Pokémon seleccionado
const usuarioActual = ref<Usuario | null>(null) // Usuario actual logueado

// Propiedades computadas
const totalPokemones = computed(() => pokemones.value.length) // Total de Pokémon
const nivelPromedio = computed(() => {
  if (pokemones.value.length === 0) return 0
  const sumaNiveles = pokemones.value.reduce((total, pokemon) => total + pokemon.nivel, 0)
  return Math.round(sumaNiveles / pokemones.value.length)
}) // Nivel promedio
const pokemonesFavoritos = computed(() => 
  pokemones.value.filter(pokemon => pokemon.favorito).length
) // Pokémon favoritos
const tiposUnicos = computed(() => {
  const tipos = new Set()
  pokemones.value.forEach(pokemon => {
    pokemon.tipo.forEach(tipo => tipos.add(tipo))
  })
  return tipos.size
}) // Tipos únicos
const tiposDisponibles = computed(() => {
  const tipos = new Set()
  pokemones.value.forEach(pokemon => {
    pokemon.tipo.forEach(tipo => tipos.add(tipo))
  })
  return Array.from(tipos)
}) // Tipos disponibles para filtro
const pokemonesFiltrados = computed(() => {
  let filtrados = pokemones.value

  // Filtrar por búsqueda
  if (busqueda.value) {
    filtrados = filtrados.filter(pokemon => 
      pokemon.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
    )
  }

  // Filtrar por tipo
  if (tipoFiltro.value) {
    filtrados = filtrados.filter(pokemon => 
      pokemon.tipo.includes(tipoFiltro.value)
    )
  }

  return filtrados
}) // Pokémon filtrados

// Métodos del componente
const cargarPokemones = async () => {
  loading.value = true // Activar estado de carga
  try {
    // Obtener usuario actual
    const usuario = AuthService.getCurrentUser()
    if (!usuario) {
      router.push('/login') // Redirigir al login si no está autenticado
      return
    }
    
    usuarioActual.value = usuario
    
    // Cargar Pokémon del entrenador
    pokemones.value = await PokemonesService.getPokemonesByEntrenador(usuario.id)
  } catch (error) {
    console.error('Error al cargar Pokémon:', error)
  } finally {
    loading.value = false // Desactivar estado de carga
  }
}

const verDetalles = (pokemon: PokemonResponse) => {
  pokemonSeleccionado.value = pokemon // Guardar Pokémon seleccionado
  showDetailModal.value = true // Mostrar modal
}

const cerrarModal = () => {
  showDetailModal.value = false // Ocultar modal
  pokemonSeleccionado.value = null // Limpiar Pokémon seleccionado
}

const toggleFavorito = async (pokemon: PokemonResponse) => {
  try {
    // Actualizar estado de favorito
    const pokemonActualizado = await PokemonesService.updatePokemon(pokemon.id, {
      favorito: !pokemon.favorito
    })
    
    // Actualizar en la lista local
    const index = pokemones.value.findIndex(p => p.id === pokemon.id)
    if (index !== -1) {
      pokemones.value[index] = pokemonActualizado
    }
  } catch (error) {
    console.error('Error al actualizar favorito:', error)
  }
}

const entrenarPokemon = async (pokemon: PokemonResponse) => {
  try {
    // Entrenar el Pokémon
    const pokemonEntrenado = await PokemonesService.entrenarPokemon(pokemon.id)
    
    // Actualizar en la lista local
    const index = pokemones.value.findIndex(p => p.id === pokemon.id)
    if (index !== -1) {
      pokemones.value[index] = pokemonEntrenado
    }
  } catch (error) {
    console.error('Error al entrenar Pokémon:', error)
  }
}

const capturarPokemon = () => {
  // Navegar a vista de captura (implementar según necesidad)
  console.log('Ir a capturar Pokémon')
  // router.push('/entrenador/capturar')
}

const formatearFecha = (fecha: string) => {
  // Formatear fecha para mostrar
  return new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Hook del ciclo de vida: se ejecuta cuando el componente se monta
onMounted(() => {
  cargarPokemones() // Cargar datos al montar el componente
})
</script>

<style scoped>
/* Estilos del dashboard de entrenador */
.entrenador-dashboard {
  padding: var(--spacing-xl);
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.dashboard-title {
  font-size: var(--font-size-4xl);
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.dashboard-subtitle {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
}

/* Sección de estadísticas */
.stats-section {
  margin-bottom: var(--spacing-3xl);
}

.section-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-xl);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
}

.stat-card {
  padding: var(--spacing-lg);
}

.stat-content {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.stat-icon {
  font-size: 2rem;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: var(--font-size-2xl);
  font-weight: 800;
  color: var(--pokemon-red);
  margin-bottom: var(--spacing-xs);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  font-weight: 500;
}

/* Sección de filtros */
.filters-section {
  margin-bottom: var(--spacing-3xl);
}

.filters-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.filters-controls {
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
  flex-wrap: wrap;
}

.search-input {
  min-width: 200px;
}

.type-select {
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  background: var(--bg-white);
}

/* Grid de Pokémon */
.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-lg);
}

.pokemon-card {
  transition: all var(--transition-normal);
}

.pokemon-card:hover {
  transform: translateY(-4px);
}

.pokemon-card.favorite {
  border: 2px solid var(--pokemon-red);
}

.pokemon-header {
  position: relative;
  text-align: center;
  padding: var(--spacing-md);
}

.pokemon-image img {
  width: 100px;
  height: 100px;
  object-fit: contain;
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
}

.level-badge {
  background: var(--pokemon-yellow);
  color: var(--text-primary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 600;
}

.pokemon-content {
  padding: var(--spacing-md);
}

.pokemon-name {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-xs);
}

.pokemon-number {
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-md);
}

.pokemon-types {
  display: flex;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-md);
  flex-wrap: wrap;
}

.type-badge {
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--text-white);
}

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
}

.stat-bar {
  flex: 1;
  height: 8px;
  background: var(--bg-light);
  border-radius: var(--border-radius-sm);
  overflow: hidden;
}

.stat-fill {
  height: 100%;
  border-radius: var(--border-radius-sm);
}

.stat-fill.hp { background: #ff6b35; }
.stat-fill.attack { background: #f5a623; }
.stat-fill.defense { background: #4a90e2; }

.stat-value {
  font-size: var(--font-size-sm);
  font-weight: 600;
  min-width: 30px;
  text-align: right;
}

.capture-date {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  text-align: center;
}

.pokemon-actions {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

/* Estados especiales */
.loading-state {
  text-align: center;
  padding: var(--spacing-3xl);
}

.loading-spinner {
  font-size: 3rem;
  animation: spin 1s linear infinite;
  margin-bottom: var(--spacing-md);
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.empty-state {
  text-align: center;
  padding: var(--spacing-3xl);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-md);
}

/* Modal de detalles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: var(--bg-white);
  border-radius: var(--border-radius-lg);
  max-width: 600px;
  max-height: 80vh;
  width: 90%;
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
}

.modal-body {
  padding: var(--spacing-lg);
  max-height: 60vh;
  overflow-y: auto;
}

.pokemon-detail {
  display: flex;
  gap: var(--spacing-lg);
}

.detail-image img {
  width: 150px;
  height: 150px;
  object-fit: contain;
}

.detail-info {
  flex: 1;
}

.detail-description {
  margin: var(--spacing-md) 0;
  color: var(--text-secondary);
  line-height: 1.6;
}

.detail-types {
  display: flex;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-md);
}

.detail-stats h5 {
  margin-bottom: var(--spacing-md);
  color: var(--text-primary);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-sm);
}

.stat-item {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-sm);
  background: var(--bg-light);
  border-radius: var(--border-radius-sm);
}

.stat-name {
  font-weight: 600;
  color: var(--text-primary);
}

/* Responsive */
@media (max-width: 768px) {
  .entrenador-dashboard {
    padding: var(--spacing-md);
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .filters-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filters-controls {
    flex-direction: column;
  }
  
  .pokemon-grid {
    grid-template-columns: 1fr;
  }
  
  .pokemon-actions {
    flex-direction: column;
  }
  
  .pokemon-detail {
    flex-direction: column;
    text-align: center;
  }
}
</style>
