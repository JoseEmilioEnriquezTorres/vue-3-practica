<template>
  <!-- Componente de tabla para mostrar entrenadores (solo para admin) -->
  <!-- Este componente encapsula la lógica de la tabla de entrenadores -->
  <div class="entrenadores-table-container">
    <!-- Header de la tabla con controles -->
    <div class="table-header">
      <h3 class="table-title">👨‍🏫 Lista de Entrenadores</h3>
      <div class="table-controls">
        <!-- Botón para refrescar -->
        <Button 
          variant="outline" 
          size="sm"
          @click="refrescar"
          :disabled="loading"
        >
          🔄 Refrescar
        </Button>
        <!-- Botón para agregar nuevo entrenador -->
        <Button 
          variant="primary" 
          size="sm"
          @click="agregarEntrenador"
        >
          ➕ Nuevo Entrenador
        </Button>
      </div>
    </div>

    <!-- Tabla de entrenadores -->
    <Card variant="default" class="table-card">
      <div class="table-wrapper">
        <table class="entrenadores-table">
          <!-- Header de la tabla -->
          <thead>
            <tr>
              <th @click="ordenarPor('id')" class="sortable">
                ID 
                <span v-if="ordenCampo === 'id'" class="sort-icon">
                  {{ ordenDireccion === 'asc' ? '↑' : '↓' }}
                </span>
              </th>
              <th @click="ordenarPor('nombre')" class="sortable">
                Nombre 
                <span v-if="ordenCampo === 'nombre'" class="sort-icon">
                  {{ ordenDireccion === 'asc' ? '↑' : '↓' }}
                </span>
              </th>
              <th @click="ordenarPor('email')" class="sortable">
                Email 
                <span v-if="ordenCampo === 'email'" class="sort-icon">
                  {{ ordenDireccion === 'asc' ? '↑' : '↓' }}
                </span>
              </th>
              <th @click="ordenarPor('region')" class="sortable">
                Región 
                <span v-if="ordenCampo === 'region'" class="sort-icon">
                  {{ ordenDireccion === 'asc' ? '↑' : '↓' }}
                </span>
              </th>
              <th @click="ordenarPor('nivel')" class="sortable">
                Nivel 
                <span v-if="ordenCampo === 'nivel'" class="sort-icon">
                  {{ ordenDireccion === 'asc' ? '↑' : '↓' }}
                </span>
              </th>
              <th @click="ordenarPor('totalPokemones')" class="sortable">
                Pokémon 
                <span v-if="ordenCampo === 'totalPokemones'" class="sort-icon">
                  {{ ordenDireccion === 'asc' ? '↑' : '↓' }}
                </span>
              </th>
              <th @click="ordenarPor('activo')" class="sortable">
                Estado 
                <span v-if="ordenCampo === 'activo'" class="sort-icon">
                  {{ ordenDireccion === 'asc' ? '↑' : '↓' }}
                </span>
              </th>
              <th>Acciones</th>
            </tr>
          </thead>
          <!-- Body de la tabla -->
          <tbody>
            <!-- v-for es una directiva de vue para iterar sobre arrays -->
            <tr 
              v-for="entrenador in entrenadoresOrdenados" 
              :key="entrenador.id"
              class="table-row"
              :class="{ 'inactive': !entrenador.activo }"
            >
              <td class="id-cell">{{ entrenador.id }}</td>
              <td class="name-cell">
                <div class="entrenador-info">
                  <div class="entrenador-name">
                    {{ entrenador.nombre }} {{ entrenador.apellido }}
                  </div>
                  <div class="entrenador-age">Edad: {{ entrenador.edad }}</div>
                </div>
              </td>
              <td class="email-cell">{{ entrenador.email }}</td>
              <td class="region-cell">
                <span class="region-badge">{{ entrenador.region }}</span>
              </td>
              <td class="level-cell">
                <span class="level-badge">{{ entrenador.nivel }}</span>
              </td>
              <td class="pokemon-cell">
                <div class="pokemon-count">
                  <span class="count-number">{{ entrenador.totalPokemones || 0 }}</span>
                  <span class="count-label">Pokémon</span>
                </div>
              </td>
              <td class="status-cell">
                <!-- :class es una directiva de vue para aplicar clases condicionales -->
                <span 
                  :class="['status-badge', entrenador.activo ? 'active' : 'inactive']"
                >
                  {{ entrenador.activo ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td class="actions-cell">
                <div class="action-buttons">
                  <!-- Botón para ver Pokémon del entrenador -->
                  <Button 
                    variant="outline" 
                    size="sm"
                    @click="verPokemones(entrenador)"
                    title="Ver Pokémon de este entrenador"
                  >
                    👁️
                  </Button>
                  <!-- Botón para editar entrenador -->
                  <Button 
                    variant="secondary" 
                    size="sm"
                    @click="editarEntrenador(entrenador)"
                    title="Editar información del entrenador"
                  >
                    ✏️
                  </Button>
                  <!-- Botón para eliminar entrenador -->
                  <Button 
                    variant="danger" 
                    size="sm"
                    @click="eliminarEntrenador(entrenador)"
                    title="Eliminar entrenador"
                    :disabled="entrenador.totalPokemones > 0"
                  >
                    🗑️
                  </Button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mensaje cuando no hay entrenadores -->
      <div v-if="entrenadores.length === 0 && !loading" class="empty-state">
        <div class="empty-icon">👥</div>
        <h4>No hay entrenadores registrados</h4>
        <p>Comienza agregando el primer entrenador al sistema</p>
        <Button variant="primary" @click="agregarEntrenador">
          ➕ Agregar Primer Entrenador
        </Button>
      </div>

      <!-- Estado de carga -->
      <div v-if="loading" class="loading-state">
        <div class="loading-spinner">🔄</div>
        <p>Cargando entrenadores...</p>
      </div>
    </Card>

    <!-- Paginación (opcional para futuras implementaciones) -->
    <div v-if="entrenadores.length > 0" class="pagination">
      <p class="pagination-info">
        Mostrando {{ entrenadores.length }} entrenador{{ entrenadores.length !== 1 ? 'es' : '' }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Importaciones de Vue
import { ref, computed } from 'vue' // ref para reactividad, computed para propiedades calculadas
import Button from '@/components/ui/Button.vue' // Componente Button reutilizable
import Card from '@/components/ui/Card.vue' // Componente Card reutilizable

// Importaciones de tipos
import type { EntrenadorResponse } from '@/types/entrenadores.types' // Tipos de entrenadores

// Props del componente (datos que recibe del componente padre)
interface Props {
  entrenadores: EntrenadorResponse[] // Lista de entrenadores
  loading?: boolean // Estado de carga
}

// Emits del componente (eventos que puede emitir al componente padre)
interface Emits {
  (e: 'ver-pokemones', entrenador: EntrenadorResponse): void // Evento para ver Pokémon
  (e: 'editar-entrenador', entrenador: EntrenadorResponse): void // Evento para editar
  (e: 'eliminar-entrenador', entrenador: EntrenadorResponse): void // Evento para eliminar
  (e: 'agregar-entrenador'): void // Evento para agregar
  (e: 'refrescar'): void // Evento para refrescar
}

// Definir props y emits
const props = withDefaults(defineProps<Props>(), {
  loading: false // Valor por defecto para loading
})

const emit = defineEmits<Emits>()

// Estados reactivos del componente
const ordenCampo = ref<string>('id') // Campo por el cual ordenar
const ordenDireccion = ref<'asc' | 'desc'>('asc') // Dirección del ordenamiento

// Propiedades computadas
const entrenadoresOrdenados = computed(() => {
  // Crear una copia del array para no modificar el original
  const entrenadores = [...props.entrenadores]
  
  // Ordenar según el campo y dirección seleccionados
  return entrenadores.sort((a, b) => {
    let valorA: any = a[ordenCampo.value as keyof EntrenadorResponse]
    let valorB: any = b[ordenCampo.value as keyof EntrenadorResponse]
    
    // Manejar casos especiales
    if (ordenCampo.value === 'nombre') {
      valorA = `${a.nombre} ${a.apellido}`
      valorB = `${b.nombre} ${b.apellido}`
    }
    
    // Comparar valores
    if (valorA < valorB) {
      return ordenDireccion.value === 'asc' ? -1 : 1
    }
    if (valorA > valorB) {
      return ordenDireccion.value === 'asc' ? 1 : -1
    }
    return 0
  })
})

// Métodos del componente
const ordenarPor = (campo: string) => {
  // Si es el mismo campo, cambiar dirección; si no, usar ascendente
  if (ordenCampo.value === campo) {
    ordenDireccion.value = ordenDireccion.value === 'asc' ? 'desc' : 'asc'
  } else {
    ordenCampo.value = campo
    ordenDireccion.value = 'asc'
  }
}

const verPokemones = (entrenador: EntrenadorResponse) => {
  // Emitir evento al componente padre
  emit('ver-pokemones', entrenador)
}

const editarEntrenador = (entrenador: EntrenadorResponse) => {
  // Emitir evento al componente padre
  emit('editar-entrenador', entrenador)
}

const eliminarEntrenador = (entrenador: EntrenadorResponse) => {
  // Confirmar eliminación
  if (confirm(`¿Estás seguro de eliminar a ${entrenador.nombre} ${entrenador.apellido}?`)) {
    // Emitir evento al componente padre
    emit('eliminar-entrenador', entrenador)
  }
}

const agregarEntrenador = () => {
  // Emitir evento al componente padre
  emit('agregar-entrenador')
}

const refrescar = () => {
  // Emitir evento al componente padre
  emit('refrescar')
}
</script>

<style scoped>
/* Estilos del componente de tabla de entrenadores */
.entrenadores-table-container {
  width: 100%;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.table-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.table-controls {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.table-card {
  padding: 0;
  overflow: hidden;
}

.table-wrapper {
  overflow-x: auto;
}

.entrenadores-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 800px;
}

.entrenadores-table th {
  background: var(--bg-light);
  padding: var(--spacing-md);
  text-align: left;
  font-weight: 600;
  color: var(--text-primary);
  border-bottom: 2px solid var(--border-color);
  cursor: pointer;
  user-select: none;
  transition: background-color var(--transition-fast);
}

.entrenadores-table th:hover {
  background: var(--bg-hover);
}

.entrenadores-table th.sortable {
  position: relative;
}

.sort-icon {
  margin-left: var(--spacing-xs);
  font-size: var(--font-size-sm);
  color: var(--pokemon-red);
}

.entrenadores-table td {
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--border-color);
  vertical-align: middle;
}

.table-row {
  transition: background-color var(--transition-fast);
}

.table-row:hover {
  background: var(--bg-hover);
}

.table-row.inactive {
  opacity: 0.6;
}

/* Estilos específicos de celdas */
.id-cell {
  font-weight: 600;
  color: var(--text-secondary);
  width: 60px;
}

.name-cell {
  min-width: 200px;
}

.entrenador-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.entrenador-name {
  font-weight: 600;
  color: var(--text-primary);
}

.entrenador-age {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.email-cell {
  font-family: monospace;
  font-size: var(--font-size-sm);
}

.region-cell {
  text-align: center;
}

.region-badge {
  background: var(--pokemon-blue);
  color: var(--text-white);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.level-cell {
  text-align: center;
}

.level-badge {
  background: var(--pokemon-yellow);
  color: var(--text-primary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-weight: 600;
  font-size: var(--font-size-sm);
}

.pokemon-cell {
  text-align: center;
}

.pokemon-count {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
}

.count-number {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--pokemon-red);
}

.count-label {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  text-transform: uppercase;
  font-weight: 500;
}

.status-cell {
  text-align: center;
}

.status-badge {
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.active {
  background: var(--pokemon-green);
  color: var(--text-white);
}

.status-badge.inactive {
  background: var(--text-secondary);
  color: var(--text-white);
}

.actions-cell {
  text-align: center;
  width: 200px;
}

.action-buttons {
  display: flex;
  gap: var(--spacing-xs);
  justify-content: center;
  flex-wrap: wrap;
}

/* Estados especiales */
.empty-state {
  text-align: center;
  padding: var(--spacing-3xl);
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.empty-state h4 {
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.empty-state p {
  color: var(--text-secondary);
  margin-bottom: var(--spacing-lg);
}

.loading-state {
  text-align: center;
  padding: var(--spacing-3xl);
}

.loading-spinner {
  font-size: 2rem;
  animation: spin 1s linear infinite;
  margin-bottom: var(--spacing-md);
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Paginación */
.pagination {
  margin-top: var(--spacing-lg);
  text-align: center;
}

.pagination-info {
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

/* Responsive */
@media (max-width: 768px) {
  .table-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .table-controls {
    justify-content: center;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .entrenadores-table {
    font-size: var(--font-size-sm);
  }
  
  .entrenadores-table th,
  .entrenadores-table td {
    padding: var(--spacing-sm);
  }
}
</style>
