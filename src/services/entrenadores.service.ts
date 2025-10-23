// Servicio para manejar todas las operaciones relacionadas con entrenadores
// Este archivo simula las llamadas a una API real

// Importamos los tipos que definiremos
import type { Entrenador, EntrenadorResponse } from '@/types/entrenadores.types'
import { API_ENDPOINTS } from '@/constants/api'

// Simulamos un delay de red como si fuera una API real
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Clase del servicio de entrenadores
export class EntrenadoresService {
  // Método para obtener todos los entrenadores (solo para admin)
  static async getAllEntrenadores(): Promise<EntrenadorResponse[]> {
    // Simulamos delay de red
    await delay(1000)
    
    // Importamos los datos simulados
    const { entrenadores } = await import('@/data/entrenadores.json')
    
    // Retornamos los datos como si vinieran de una API
    return entrenadores
  }

  // Método para obtener un entrenador por ID
  static async getEntrenadorById(id: number): Promise<Entrenador> {
    await delay(800)
    
    const { entrenadores } = await import('@/data/entrenadores.json')
    const entrenador = entrenadores.find(e => e.id === id)
    
    if (!entrenador) {
      throw new Error(`Entrenador con ID ${id} no encontrado`)
    }
    
    return entrenador
  }

  // Método para obtener los Pokémon de un entrenador específico
  static async getPokemonesByEntrenador(entrenadorId: number) {
    await delay(600)
    
    const { pokemones } = await import('@/data/pokemones.json')
    return pokemones.filter(pokemon => pokemon.entrenadorId === entrenadorId)
  }

  // Método para crear un nuevo entrenador (solo para admin)
  static async createEntrenador(entrenadorData: Omit<Entrenador, 'id'>): Promise<Entrenador> {
    await delay(1200)
    
    // Simulamos la creación
    const nuevoEntrenador: Entrenador = {
      id: Date.now(), // ID temporal
      ...entrenadorData
    }
    
    return nuevoEntrenador
  }

  // Método para actualizar un entrenador
  static async updateEntrenador(id: number, data: Partial<Entrenador>): Promise<Entrenador> {
    await delay(1000)
    
    const entrenador = await this.getEntrenadorById(id)
    return { ...entrenador, ...data }
  }

  // Método para eliminar un entrenador (solo para admin)
  static async deleteEntrenador(id: number): Promise<boolean> {
    await delay(800)
    
    // Simulamos la eliminación
    return true
  }
}
