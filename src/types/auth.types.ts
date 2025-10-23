// Tipos TypeScript para el módulo de autenticación
// Estos tipos definen la estructura de datos para usuarios y autenticación

// Tipo base para un usuario
export interface Usuario {
  id: number // ID único del usuario
  nombre: string // Nombre del usuario
  apellido: string // Apellido del usuario
  email: string // Email del usuario
  password: string // Contraseña (encriptada en producción)
  rol: 'admin' | 'entrenador' // Rol del usuario en el sistema
  activo: boolean // Si el usuario está activo
  fechaRegistro: string // Fecha de registro
  ultimoAcceso?: string // Última vez que accedió al sistema
}

// Tipo para las credenciales de login
export interface LoginCredentials {
  email: string // Email del usuario
  password: string // Contraseña del usuario
}

// Tipo para la respuesta de autenticación
export interface AuthResponse {
  token: string // Token de autenticación
  usuario: Usuario // Datos del usuario autenticado
  success: boolean // Si el login fue exitoso
  expiresIn?: number // Tiempo de expiración del token (en segundos)
}

// Tipo para registrar un nuevo usuario
export interface RegisterUserRequest {
  nombre: string
  apellido: string
  email: string
  password: string
  confirmPassword: string
  rol?: 'entrenador' // Por defecto entrenador, admin solo se asigna manualmente
}

// Tipo para cambiar contraseña
export interface ChangePasswordRequest {
  currentPassword: string // Contraseña actual
  newPassword: string // Nueva contraseña
  confirmPassword: string // Confirmación de nueva contraseña
}

// Tipo para actualizar perfil de usuario
export interface UpdateProfileRequest {
  nombre?: string
  apellido?: string
  email?: string
}

// Tipo para la sesión del usuario
export interface UserSession {
  token: string
  usuario: Usuario
  loginTime: string
  lastActivity: string
  isExpired: boolean
}

// Tipo para los permisos del usuario
export interface UserPermissions {
  canViewEntrenadores: boolean // Puede ver lista de entrenadores
  canEditEntrenadores: boolean // Puede editar entrenadores
  canDeleteEntrenadores: boolean // Puede eliminar entrenadores
  canViewAllPokemones: boolean // Puede ver todos los Pokémon
  canManagePokemones: boolean // Puede gestionar Pokémon
  canViewStats: boolean // Puede ver estadísticas
  canManageUsers: boolean // Puede gestionar usuarios
}
