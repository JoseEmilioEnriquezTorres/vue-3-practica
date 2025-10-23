// Constantes para las rutas de la API
// Este archivo centraliza todas las URLs de endpoints para evitar escribir rutas repetidas

// Base URL de la API (en producción sería la URL real del backend)
export const API_BASE_URL = 'https://api.centro-pokemon.com/v1'

// Endpoints para el módulo de entrenadores
export const API_ENDPOINTS = {
  // Endpoints de autenticación
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`, // Endpoint para hacer login
    LOGOUT: `${API_BASE_URL}/auth/logout`, // Endpoint para hacer logout
    REFRESH: `${API_BASE_URL}/auth/refresh`, // Endpoint para refrescar token
    PROFILE: `${API_BASE_URL}/auth/profile`, // Endpoint para obtener perfil
    CHANGE_PASSWORD: `${API_BASE_URL}/auth/change-password` // Endpoint para cambiar contraseña
  },

  // Endpoints para entrenadores
  ENTRENADORES: {
    BASE: `${API_BASE_URL}/entrenadores`, // Base para operaciones de entrenadores
    GET_ALL: `${API_BASE_URL}/entrenadores`, // Obtener todos los entrenadores
    GET_BY_ID: (id: number) => `${API_BASE_URL}/entrenadores/${id}`, // Obtener entrenador por ID
    CREATE: `${API_BASE_URL}/entrenadores`, // Crear nuevo entrenador
    UPDATE: (id: number) => `${API_BASE_URL}/entrenadores/${id}`, // Actualizar entrenador
    DELETE: (id: number) => `${API_BASE_URL}/entrenadores/${id}`, // Eliminar entrenador
    GET_POKEMONES: (id: number) => `${API_BASE_URL}/entrenadores/${id}/pokemones`, // Pokémon de un entrenador
    GET_STATS: (id: number) => `${API_BASE_URL}/entrenadores/${id}/stats` // Estadísticas de un entrenador
  },

  // Endpoints para Pokémon
  POKEMONES: {
    BASE: `${API_BASE_URL}/pokemones`, // Base para operaciones de Pokémon
    GET_ALL: `${API_BASE_URL}/pokemones`, // Obtener todos los Pokémon
    GET_BY_ID: (id: number) => `${API_BASE_URL}/pokemones/${id}`, // Obtener Pokémon por ID
    GET_BY_ENTRENADOR: (entrenadorId: number) => `${API_BASE_URL}/pokemones?entrenador=${entrenadorId}`, // Pokémon de un entrenador
    CAPTURAR: `${API_BASE_URL}/pokemones/capturar`, // Capturar nuevo Pokémon
    LIBERAR: (id: number) => `${API_BASE_URL}/pokemones/${id}/liberar`, // Liberar Pokémon
    UPDATE: (id: number) => `${API_BASE_URL}/pokemones/${id}`, // Actualizar Pokémon
    ENTRENAR: (id: number) => `${API_BASE_URL}/pokemones/${id}/entrenar`, // Entrenar Pokémon
    GET_STATS: (id: number) => `${API_BASE_URL}/pokemones/${id}/stats`, // Estadísticas de Pokémon
    EVOLUCIONAR: (id: number) => `${API_BASE_URL}/pokemones/${id}/evolucionar` // Evolucionar Pokémon
  },

  // Endpoints para usuarios
  USUARIOS: {
    BASE: `${API_BASE_URL}/usuarios`, // Base para operaciones de usuarios
    GET_ALL: `${API_BASE_URL}/usuarios`, // Obtener todos los usuarios
    GET_BY_ID: (id: number) => `${API_BASE_URL}/usuarios/${id}`, // Obtener usuario por ID
    CREATE: `${API_BASE_URL}/usuarios`, // Crear nuevo usuario
    UPDATE: (id: number) => `${API_BASE_URL}/usuarios/${id}`, // Actualizar usuario
    DELETE: (id: number) => `${API_BASE_URL}/usuarios/${id}`, // Eliminar usuario
    GET_PERMISSIONS: (id: number) => `${API_BASE_URL}/usuarios/${id}/permissions` // Permisos de usuario
  }
} as const

// Códigos de estado HTTP comunes
export const HTTP_STATUS = {
  OK: 200, // Solicitud exitosa
  CREATED: 201, // Recurso creado exitosamente
  NO_CONTENT: 204, // Sin contenido (para operaciones exitosas sin respuesta)
  BAD_REQUEST: 400, // Solicitud incorrecta
  UNAUTHORIZED: 401, // No autorizado
  FORBIDDEN: 403, // Prohibido
  NOT_FOUND: 404, // No encontrado
  INTERNAL_SERVER_ERROR: 500 // Error interno del servidor
} as const

// Mensajes de error comunes
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de conexión. Verifica tu internet.',
  UNAUTHORIZED: 'No tienes permisos para realizar esta acción.',
  NOT_FOUND: 'El recurso solicitado no fue encontrado.',
  VALIDATION_ERROR: 'Los datos enviados no son válidos.',
  SERVER_ERROR: 'Error interno del servidor. Intenta más tarde.',
  INVALID_CREDENTIALS: 'Email o contraseña incorrectos.',
  TOKEN_EXPIRED: 'Tu sesión ha expirado. Inicia sesión nuevamente.'
} as const
