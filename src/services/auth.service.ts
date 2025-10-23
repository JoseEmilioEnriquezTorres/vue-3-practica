// Servicio para manejar autenticación y login
// Este archivo simula las llamadas a una API real de autenticación

// Importamos los tipos que definiremos
import type { Usuario, LoginCredentials, AuthResponse } from '@/types/auth.types'
import { API_ENDPOINTS } from '@/constants/api'

// Simulamos un delay de red como si fuera una API real
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Clase del servicio de autenticación
export class AuthService {
  // Método para hacer login
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay(1500) // Simulamos tiempo de autenticación
    
    const { usuarios } = await import('@/data/usuarios.json')
    
    // Buscamos el usuario por email
    const usuario = usuarios.find(u => 
      u.email === credentials.email && 
      u.password === credentials.password
    )
    
    if (!usuario) {
      throw new Error('Credenciales incorrectas')
    }
    
    // Simulamos la generación de un token
    const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // Guardamos el token en localStorage (simulando sesión)
    localStorage.setItem('auth_token', token)
    localStorage.setItem('user_data', JSON.stringify(usuario))
    
    return {
      token,
      usuario,
      success: true
    }
  }

  // Método para hacer logout
  static async logout(): Promise<boolean> {
    await delay(500)
    
    // Limpiamos el localStorage
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user_data')
    
    return true
  }

  // Método para verificar si el usuario está autenticado
  static isAuthenticated(): boolean {
    const token = localStorage.getItem('auth_token')
    return !!token
  }

  // Método para obtener el usuario actual
  static getCurrentUser(): Usuario | null {
    const userData = localStorage.getItem('user_data')
    if (userData) {
      return JSON.parse(userData)
    }
    return null
  }

  // Método para verificar si el usuario es admin
  static isAdmin(): boolean {
    const user = this.getCurrentUser()
    return user?.rol === 'admin'
  }

  // Método para verificar si el usuario es entrenador
  static isEntrenador(): boolean {
    const user = this.getCurrentUser()
    return user?.rol === 'entrenador'
  }

  // Método para obtener el token de autenticación
  static getToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  // Método para refrescar el token (simulamos renovación)
  static async refreshToken(): Promise<string> {
    await delay(800)
    
    const newToken = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem('auth_token', newToken)
    
    return newToken
  }

  // Método para cambiar contraseña
  static async changePassword(oldPassword: string, newPassword: string): Promise<boolean> {
    await delay(1200)
    
    const user = this.getCurrentUser()
    if (!user || user.password !== oldPassword) {
      throw new Error('Contraseña actual incorrecta')
    }
    
    // Simulamos el cambio de contraseña
    return true
  }
}
