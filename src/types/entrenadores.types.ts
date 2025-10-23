// Tipos TypeScript para el módulo de entrenadores
// Estos tipos definen la estructura de datos que maneja nuestro sistema

// Tipo base para un entrenador
export interface Entrenador {
  id: number // ID único del entrenador
  nombre: string // Nombre del entrenador
  apellido: string // Apellido del entrenador
  email: string // Email del entrenador
  edad: number // Edad del entrenador
  region: string // Región de origen del entrenador
  nivel: number // Nivel de experiencia del entrenador
  pokemonesCapturados: number // Cantidad de Pokémon capturados
  fechaRegistro: string // Fecha de registro en el sistema
  activo: boolean // Si el entrenador está activo
}

// Tipo para la respuesta de la API (incluye datos adicionales)
export interface EntrenadorResponse extends Entrenador {
  // Podemos agregar campos adicionales que vienen de la API
  ultimaActividad?: string // Última vez que estuvo activo
  totalPokemones?: number // Total de Pokémon que tiene
}

// Tipo para crear un nuevo entrenador (sin ID)
export interface CreateEntrenadorRequest {
  nombre: string
  apellido: string
  email: string
  edad: number
  region: string
  nivel?: number // Opcional, por defecto 1
}

// Tipo para actualizar un entrenador
export interface UpdateEntrenadorRequest {
  nombre?: string
  apellido?: string
  email?: string
  edad?: number
  region?: string
  nivel?: number
  activo?: boolean
}

// Tipo para las estadísticas de un entrenador
export interface EntrenadorStats {
  totalPokemones: number // Total de Pokémon capturados
  nivelPromedio: number // Nivel promedio de sus Pokémon
  regionesVisitadas: string[] // Regiones que ha visitado
  diasActivo: number // Días que lleva activo
  pokemonesFavoritos: string[] // Tipos de Pokémon favoritos
}
