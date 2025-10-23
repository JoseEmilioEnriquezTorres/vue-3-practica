// Tipos TypeScript para el módulo de Pokémon
// Estos tipos definen la estructura de datos de los Pokémon

// Tipo base para un Pokémon
export interface Pokemon {
  id: number // ID único del Pokémon
  nombre: string // Nombre del Pokémon
  numero: number // Número en la Pokédex
  tipo: string[] // Tipos del Pokémon (puede tener varios)
  nivel: number // Nivel actual del Pokémon
  experiencia: number // Experiencia actual
  hp: number // Puntos de salud
  ataque: number // Puntos de ataque
  defensa: number // Puntos de defensa
  velocidad: number // Puntos de velocidad
  entrenadorId: number // ID del entrenador que lo posee
  fechaCaptura: string // Fecha cuando fue capturado
  favorito: boolean // Si es favorito del entrenador
  activo: boolean // Si está activo (no liberado)
}

// Tipo para la respuesta de la API (incluye datos adicionales)
export interface PokemonResponse extends Pokemon {
  // Campos adicionales que pueden venir de la API
  imagen?: string // URL de la imagen del Pokémon
  descripcion?: string // Descripción del Pokémon
  habilidades?: string[] // Habilidades especiales
  evoluciones?: number[] // IDs de sus evoluciones
}

// Tipo para capturar un nuevo Pokémon
export interface CapturarPokemonRequest {
  nombre: string
  numero: number
  tipo: string[]
  nivel?: number // Por defecto 1
  entrenadorId: number
}

// Tipo para actualizar un Pokémon
export interface UpdatePokemonRequest {
  nombre?: string
  nivel?: number
  experiencia?: number
  hp?: number
  ataque?: number
  defensa?: number
  velocidad?: number
  favorito?: boolean
  activo?: boolean
}

// Tipo para las estadísticas de un Pokémon
export interface PokemonStats {
  nivel: number
  experiencia: number
  hp: number
  ataque: number
  defensa: number
  velocidad: number
  totalStats: number // Suma de todas las estadísticas
}

// Tipo para el entrenamiento de un Pokémon
export interface EntrenamientoPokemon {
  pokemonId: number
  tipoEntrenamiento: 'ataque' | 'defensa' | 'velocidad' | 'hp' | 'general'
  duracion: number // Duración en minutos
  mejoras: {
    hp?: number
    ataque?: number
    defensa?: number
    velocidad?: number
  }
}

// Tipo para las evoluciones
export interface EvolucionPokemon {
  pokemonId: number
  pokemonEvolucion: number
  nivelRequerido: number
  itemRequerido?: string
  condicion?: string
}
