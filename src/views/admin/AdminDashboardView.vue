<template>
  <!-- Vista del Dashboard para Administradores -->
  <!-- Esta vista muestra estadísticas generales y gestión de entrenadores -->
  <div class="admin-dashboard">
    <!-- Header del dashboard -->
    <div class="dashboard-header">
      <h1 class="dashboard-title">
        🎮 Panel de Administración - Centro Pokémon
      </h1>
      <p class="dashboard-subtitle">
        Gestiona entrenadores, Pokémon y estadísticas del sistema
      </p>
    </div>

    <!-- Estadísticas generales -->
    <section class="stats-section">
      <h2 class="section-title">📊 Estadísticas Generales</h2>
      <div class="stats-grid">
        <!-- Card de estadística: Total de entrenadores -->
        <Card variant="elevated" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">👥</div>
            <div class="stat-info">
              <div class="stat-number">{{ totalEntrenadores }}</div>
              <div class="stat-label">Entrenadores Registrados</div>
            </div>
          </div>
        </Card>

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

        <!-- Card de estadística: Entrenadores activos -->
        <Card variant="elevated" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">🟢</div>
            <div class="stat-info">
              <div class="stat-number">{{ entrenadoresActivos }}</div>
              <div class="stat-label">Entrenadores Activos</div>
            </div>
          </div>
        </Card>

        <!-- Card de estadística: Promedio de nivel -->
        <Card variant="elevated" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">📈</div>
            <div class="stat-info">
              <div class="stat-number">{{ nivelPromedio }}</div>
              <div class="stat-label">Nivel Promedio</div>
            </div>
          </div>
        </Card>
      </div>
    </section>

    <!-- Tabla de entrenadores -->
    <section class="entrenadores-section">
      <div class="section-header">
        <h2 class="section-title">👨‍🏫 Gestión de Entrenadores</h2>
        <Button 
          variant="primary" 
          size="md"
          @click="refreshEntrenadores"
          :disabled="loading"
        >
          🔄 Actualizar
        </Button>
      </div>

      <!-- Tabla de entrenadores -->
      <Card variant="default" class="table-container">
        <div class="table-wrapper">
          <table class="entrenadores-table">
            <!-- Header de la tabla -->
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Región</th>
                <th>Nivel</th>
                <th>Pokémon</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <!-- Body de la tabla -->
            <tbody>
              <!-- v-for es una directiva de vue para iterar sobre arrays -->
              <tr 
                v-for="entrenador in entrenadores" 
                :key="entrenador.id"
                class="table-row"
              >
                <td>{{ entrenador.id }}</td>
                <td>{{ entrenador.nombre }} {{ entrenador.apellido }}</td>
                <td>{{ entrenador.email }}</td>
                <td>{{ entrenador.region }}</td>
                <td>
                  <span class="nivel-badge">{{ entrenador.nivel }}</span>
                </td>
                <td>{{ entrenador.totalPokemones }}</td>
                <td>
                  <!-- :class es una directiva de vue para aplicar clases condicionales -->
                  <span 
                    :class="['status-badge', entrenador.activo ? 'active' : 'inactive']"
                  >
                    {{ entrenador.activo ? 'Activo' : 'Inactivo' }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <!-- Botón para ver Pokémon del entrenador -->
                    <Button 
                      variant="outline" 
                      size="sm"
                      @click="verPokemones(entrenador)"
                    >
                      👁️ Ver Pokémon
                    </Button>
                    <!-- Botón para editar entrenador -->
                    <Button 
                      variant="secondary" 
                      size="sm"
                      @click="editarEntrenador(entrenador)"
                    >
                      ✏️ Editar
                    </Button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </section>

    <!-- Modal para ver Pokémon de un entrenador -->
    <!-- v-if es una directiva de vue para mostrar/ocultar elementos condicionalmente -->
    <div v-if="showPokemonModal" class="modal-overlay" @click="cerrarModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>Pokémon de {{ entrenadorSeleccionado?.nombre }} {{ entrenadorSeleccionado?.apellido }}</h3>
          <Button variant="danger" size="sm" @click="cerrarModal">
            ❌ Cerrar
          </Button>
        </div>
        <div class="modal-body">
          <!-- Grid de Pokémon -->
          <div class="pokemon-grid">
            <Card 
              v-for="pokemon in pokemonesEntrenador" 
              :key="pokemon.id"
              variant="elevated"
              class="pokemon-card"
            >
              <div class="pokemon-info">
                <div class="pokemon-image">
                  <img :src="pokemon.imagen" :alt="pokemon.nombre" />
                </div>
                <div class="pokemon-details">
                  <h4>{{ pokemon.nombre }}</h4>
                  <p>Nivel: {{ pokemon.nivel }}</p>
                  <p>Tipo: {{ pokemon.tipo.join(', ') }}</p>
                  <p>HP: {{ pokemon.hp }}</p>
                </div>
              </div>
            </Card>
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

// Importaciones de servicios
import { EntrenadoresService } from '@/services/entrenadores.service' // Servicio de entrenadores
import { PokemonesService } from '@/services/pokemones.service' // Servicio de Pokémon
import type { EntrenadorResponse } from '@/types/entrenadores.types' // Tipos de entrenadores
import type { PokemonResponse } from '@/types/pokemones.types' // Tipos de Pokémon

// Router para navegación
const router = useRouter()

// Estados reactivos del componente
const loading = ref(false) // Estado de carga
const entrenadores = ref<EntrenadorResponse[]>([]) // Lista de entrenadores
const showPokemonModal = ref(false) // Mostrar/ocultar modal de Pokémon
const entrenadorSeleccionado = ref<EntrenadorResponse | null>(null) // Entrenador seleccionado
const pokemonesEntrenador = ref<PokemonResponse[]>([]) // Pokémon del entrenador seleccionado

// Propiedades computadas (se recalculan automáticamente cuando cambian las dependencias)
const totalEntrenadores = computed(() => entrenadores.value.length) // Total de entrenadores
const totalPokemones = computed(() => 
  entrenadores.value.reduce((total, entrenador) => total + (entrenador.totalPokemones || 0), 0)
) // Total de Pokémon
const entrenadoresActivos = computed(() => 
  entrenadores.value.filter(entrenador => entrenador.activo).length
) // Entrenadores activos
const nivelPromedio = computed(() => {
  if (entrenadores.value.length === 0) return 0
  const sumaNiveles = entrenadores.value.reduce((total, entrenador) => total + entrenador.nivel, 0)
  return Math.round(sumaNiveles / entrenadores.value.length)
}) // Nivel promedio

// Métodos del componente
const cargarEntrenadores = async () => {
  loading.value = true // Activar estado de carga
  try {
    // Llamada al servicio para obtener entrenadores
    entrenadores.value = await EntrenadoresService.getAllEntrenadores()
  } catch (error) {
    console.error('Error al cargar entrenadores:', error)
    // Aquí podrías mostrar un mensaje de error al usuario
  } finally {
    loading.value = false // Desactivar estado de carga
  }
}

const verPokemones = async (entrenador: EntrenadorResponse) => {
  entrenadorSeleccionado.value = entrenador // Guardar entrenador seleccionado
  showPokemonModal.value = true // Mostrar modal
  
  try {
    // Cargar Pokémon del entrenador
    pokemonesEntrenador.value = await PokemonesService.getPokemonesByEntrenador(entrenador.id)
  } catch (error) {
    console.error('Error al cargar Pokémon:', error)
  }
}

const editarEntrenador = (entrenador: EntrenadorResponse) => {
  // Navegar a vista de edición (implementar según necesidad)
  console.log('Editar entrenador:', entrenador)
  // router.push(`/admin/entrenadores/${entrenador.id}/editar`)
}

const cerrarModal = () => {
  showPokemonModal.value = false // Ocultar modal
  entrenadorSeleccionado.value = null // Limpiar entrenador seleccionado
  pokemonesEntrenador.value = [] // Limpiar Pokémon
}

const refreshEntrenadores = () => {
  cargarEntrenadores() // Recargar entrenadores
}

// Hook del ciclo de vida: se ejecuta cuando el componente se monta
onMounted(() => {
  cargarEntrenadores() // Cargar datos al montar el componente
})
</script>

<style scoped>
/* Estilos del dashboard de administración */
.admin-dashboard {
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
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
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
  font-size: 2.5rem;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: var(--font-size-3xl);
  font-weight: 800;
  color: var(--pokemon-red);
  margin-bottom: var(--spacing-xs);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  font-weight: 500;
}

/* Sección de entrenadores */
.entrenadores-section {
  margin-bottom: var(--spacing-3xl);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
}

.table-container {
  padding: 0;
  overflow: hidden;
}

.table-wrapper {
  overflow-x: auto;
}

.entrenadores-table {
  width: 100%;
  border-collapse: collapse;
}

.entrenadores-table th {
  background: var(--bg-light);
  padding: var(--spacing-md);
  text-align: left;
  font-weight: 600;
  color: var(--text-primary);
  border-bottom: 2px solid var(--border-color);
}

.entrenadores-table td {
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--border-color);
}

.table-row:hover {
  background: var(--bg-light);
}

.nivel-badge {
  background: var(--pokemon-yellow);
  color: var(--text-primary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-weight: 600;
  font-size: var(--font-size-sm);
}

.status-badge {
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.status-badge.active {
  background: var(--pokemon-green);
  color: var(--text-white);
}

.status-badge.inactive {
  background: var(--text-secondary);
  color: var(--text-white);
}

.action-buttons {
  display: flex;
  gap: var(--spacing-sm);
}

/* Modal de Pokémon */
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
  max-width: 800px;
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

.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--spacing-md);
}

.pokemon-card {
  padding: var(--spacing-md);
}

.pokemon-info {
  text-align: center;
}

.pokemon-image img {
  width: 80px;
  height: 80px;
  object-fit: contain;
}

.pokemon-details h4 {
  margin: var(--spacing-sm) 0;
  color: var(--text-primary);
}

.pokemon-details p {
  margin: var(--spacing-xs) 0;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

/* Responsive */
@media (max-width: 768px) {
  .admin-dashboard {
    padding: var(--spacing-md);
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .section-header {
    flex-direction: column;
    gap: var(--spacing-md);
  }
  
  .action-buttons {
    flex-direction: column;
  }
}
</style>
