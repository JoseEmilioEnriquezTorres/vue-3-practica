// Servicio para manejar todas las operaciones relacionadas con Pokémon
// Este archivo simula las llamadas a una API real para Pokémon

// Importamos los tipos que definiremos
import type { Pokemon, PokemonResponse } from '@/types/pokemones.types'
import { API_ENDPOINTS } from '@/constants/api'

// Simulamos un delay de red como si fuera una API real
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Clase del servicio de Pokémon
export class PokemonesService {
  // Método para obtener todos los Pokémon de un entrenador específico
  static async getPokemonesByEntrenador(entrenadorId: number): Promise<PokemonResponse[]> {
    await delay(800)
    
    const { pokemones } = await import('@/data/pokemones.json')
    return pokemones.filter(pokemon => pokemon.entrenadorId === entrenadorId)
  }

  // Método para obtener un Pokémon específico por ID
  static async getPokemonById(id: number): Promise<Pokemon> {
    await delay(600)
    
    const { pokemones } = await import('@/data/pokemones.json')
    const pokemon = pokemones.find(p => p.id === id)
    
    if (!pokemon) {
      throw new Error(`Pokémon con ID ${id} no encontrado`)
    }
    
    return pokemon
  }

  // Método para capturar un nuevo Pokémon
  static async capturarPokemon(pokemonData: Omit<Pokemon, 'id'>): Promise<Pokemon> {
    await delay(1500) // Simulamos el tiempo de captura
    
    const nuevoPokemon: Pokemon = {
      id: Date.now(), // ID temporal
      ...pokemonData
    }
    
    return nuevoPokemon
  }

  // Método para liberar un Pokémon
  static async liberarPokemon(id: number): Promise<boolean> {
    await delay(1000)
    
    // Simulamos la liberación
    return true
  }

  // Método para actualizar información de un Pokémon
  static async updatePokemon(id: number, data: Partial<Pokemon>): Promise<Pokemon> {
    await delay(800)
    
    const pokemon = await this.getPokemonById(id)
    return { ...pokemon, ...data }
  }

  // Método para obtener estadísticas de un Pokémon
  static async getPokemonStats(id: number) {
    await delay(500)
    
    const pokemon = await this.getPokemonById(id)
    return {
      nivel: pokemon.nivel,
      experiencia: pokemon.experiencia,
      hp: pokemon.hp,
      ataque: pokemon.ataque,
      defensa: pokemon.defensa,
      velocidad: pokemon.velocidad
    }
  }

  // Método para entrenar un Pokémon (aumentar nivel)
  static async entrenarPokemon(id: number): Promise<Pokemon> {
    await delay(2000) // Simulamos tiempo de entrenamiento
    
    const pokemon = await this.getPokemonById(id)
    const nuevoNivel = pokemon.nivel + 1
    const nuevaExperiencia = pokemon.experiencia + 100
    
    return {
      ...pokemon,
      nivel: nuevoNivel,
      experiencia: nuevaExperiencia,
      hp: pokemon.hp + 10, // Aumentar HP al subir nivel
      ataque: pokemon.ataque + 5,
      defensa: pokemon.defensa + 5,
      velocidad: pokemon.velocidad + 3
    }
  }
}
