// Constantes de la aplicación Centro Pokémon

// Rutas de la aplicación
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  ENTRENADORES: '/entrenadores',
  POKEMON: '/pokemon',
  NOTICIAS: '/noticias',
  PROFILE: '/profile',
  DASHBOARD: '/dashboard'
} as const

// Tipos de Pokémon
export const POKEMON_TYPES = {
  NORMAL: 'normal',
  FIRE: 'fire',
  WATER: 'water',
  ELECTRIC: 'electric',
  GRASS: 'grass',
  ICE: 'ice',
  FIGHTING: 'fighting',
  POISON: 'poison',
  GROUND: 'ground',
  FLYING: 'flying',
  PSYCHIC: 'psychic',
  BUG: 'bug',
  ROCK: 'rock',
  GHOST: 'ghost',
  DRAGON: 'dragon',
  DARK: 'dark',
  STEEL: 'steel',
  FAIRY: 'fairy'
} as const

// Categorías de noticias
export const NEWS_CATEGORIES = {
  DISCOVERY: 'Descubrimiento',
  COMPETITION: 'Competencia',
  TECHNOLOGY: 'Tecnología',
  SECURITY: 'Seguridad',
  EVENT: 'Evento',
  SCIENCE: 'Ciencia',
  TRAINING: 'Entrenamiento',
  RESEARCH: 'Investigación'
} as const

// Servicios del Centro Pokémon
export const CENTER_SERVICES = {
  HEALING: 'Curación de Pokémon',
  STORAGE: 'Almacenamiento',
  TRADING: 'Intercambio',
  TRAINING: 'Entrenamiento',
  RESEARCH: 'Investigación',
  EVOLUTION: 'Evolución'
} as const

// Estados de autenticación
export const AUTH_STATUS = {
  LOGGED_IN: 'logged_in',
  LOGGED_OUT: 'logged_out',
  LOADING: 'loading',
  ERROR: 'error'
} as const

// Validaciones
export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 8,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 20,
  POKEMON_NAME_MAX_LENGTH: 20
} as const

// Mensajes de error comunes
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'Este campo es obligatorio',
  INVALID_EMAIL: 'Por favor, ingresa un email válido',
  PASSWORD_TOO_SHORT: `La contraseña debe tener al menos ${VALIDATION_RULES.PASSWORD_MIN_LENGTH} caracteres`,
  USERNAME_TOO_SHORT: `El nombre de usuario debe tener al menos ${VALIDATION_RULES.USERNAME_MIN_LENGTH} caracteres`,
  USERNAME_TOO_LONG: `El nombre de usuario no puede tener más de ${VALIDATION_RULES.USERNAME_MAX_LENGTH} caracteres`,
  PASSWORDS_DONT_MATCH: 'Las contraseñas no coinciden',
  LOGIN_FAILED: 'Credenciales incorrectas',
  NETWORK_ERROR: 'Error de conexión. Inténtalo de nuevo.',
  UNKNOWN_ERROR: 'Ha ocurrido un error inesperado'
} as const

// Mensajes de éxito
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: '¡Bienvenido de vuelta!',
  REGISTER_SUCCESS: '¡Cuenta creada exitosamente!',
  LOGOUT_SUCCESS: 'Sesión cerrada correctamente',
  POKEMON_SAVED: 'Pokémon guardado exitosamente',
  POKEMON_DELETED: 'Pokémon eliminado correctamente',
  PROFILE_UPDATED: 'Perfil actualizado correctamente'
} as const

// Configuración de la aplicación
export const APP_CONFIG = {
  NAME: 'Centro Pokémon',
  VERSION: '1.0.0',
  DESCRIPTION: 'El lugar donde los entrenadores pueden gestionar sus Pokémon',
  MAX_POKEMON_PER_TRAINER: 6,
  MAX_STORAGE_POKEMON: 1000,
  SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutos en milisegundos
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
} as const

// Colores de tipos de Pokémon
export const POKEMON_TYPE_COLORS = {
  [POKEMON_TYPES.NORMAL]: '#A8A878',
  [POKEMON_TYPES.FIRE]: '#F08030',
  [POKEMON_TYPES.WATER]: '#6890F0',
  [POKEMON_TYPES.ELECTRIC]: '#F8D030',
  [POKEMON_TYPES.GRASS]: '#78C850',
  [POKEMON_TYPES.ICE]: '#98D8D8',
  [POKEMON_TYPES.FIGHTING]: '#C03028',
  [POKEMON_TYPES.POISON]: '#A040A0',
  [POKEMON_TYPES.GROUND]: '#E0C068',
  [POKEMON_TYPES.FLYING]: '#A890F0',
  [POKEMON_TYPES.PSYCHIC]: '#F85888',
  [POKEMON_TYPES.BUG]: '#A8B820',
  [POKEMON_TYPES.ROCK]: '#B8A038',
  [POKEMON_TYPES.GHOST]: '#705898',
  [POKEMON_TYPES.DRAGON]: '#7038F8',
  [POKEMON_TYPES.DARK]: '#705848',
  [POKEMON_TYPES.STEEL]: '#B8B8D0',
  [POKEMON_TYPES.FAIRY]: '#EE99AC'
} as const

// Regiones de Pokémon
export const POKEMON_REGIONS = {
  KANTO: 'Kanto',
  JOHTO: 'Johto',
  HOENN: 'Hoenn',
  SINNOH: 'Sinnoh',
  UNOVA: 'Unova',
  KALOS: 'Kalos',
  ALOLA: 'Alola',
  GALAR: 'Galar',
  PALDEA: 'Paldea'
} as const

// Niveles de experiencia
export const EXPERIENCE_LEVELS = {
  BEGINNER: 'Principiante',
  INTERMEDIATE: 'Intermedio',
  ADVANCED: 'Avanzado',
  EXPERT: 'Experto',
  MASTER: 'Maestro',
  CHAMPION: 'Campeón'
} as const
