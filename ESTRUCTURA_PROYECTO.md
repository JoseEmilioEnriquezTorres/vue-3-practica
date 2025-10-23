# 🎮 Centro Pokémon - Estructura del Proyecto

Este proyecto está diseñado para enseñar Vue.js de manera práctica y modular. Aquí encontrarás una explicación completa de la estructura y cómo funciona cada parte.

## 📁 Estructura de Carpetas

```
src/
├── components/           # Componentes reutilizables
│   ├── admin/           # Componentes específicos para administradores
│   │   └── EntrenadoresTable.vue
│   ├── entrenador/      # Componentes específicos para entrenadores
│   │   └── PokemonCard.vue
│   ├── layout/          # Componentes de layout
│   │   ├── Header.vue
│   │   └── Footer.vue
│   └── ui/              # Componentes de interfaz
│       ├── Button.vue
│       ├── Card.vue
│       └── Input.vue
├── constants/           # Constantes del proyecto
│   └── api.ts          # Rutas de API y constantes
├── data/               # Datos simulados (JSON)
│   ├── usuarios.json
│   ├── entrenadores.json
│   └── pokemones.json
├── router/            # Configuración de rutas
│   └── index.ts
├── services/          # Servicios (lógica de negocio)
│   ├── auth.service.ts
│   ├── entrenadores.service.ts
│   └── pokemones.service.ts
├── types/             # Tipos TypeScript
│   ├── auth.types.ts
│   ├── entrenadores.types.ts
│   └── pokemones.types.ts
├── views/             # Vistas de la aplicación
│   ├── admin/         # Vistas para administradores
│   │   └── AdminDashboardView.vue
│   ├── entrenador/    # Vistas para entrenadores
│   │   └── EntrenadorDashboardView.vue
│   ├── HomeView.vue
│   └── LoginView.vue
└── assets/            # Recursos estáticos
    └── styles/
```

## 🎯 Roles del Sistema

### 👨‍💼 Administrador
- **Acceso**: Panel de administración completo
- **Funciones**:
  - Ver tabla con todos los entrenadores
  - Ver Pokémon de cualquier entrenador
  - Gestionar entrenadores (crear, editar, eliminar)
  - Ver estadísticas generales del sistema

### 🎒 Entrenador
- **Acceso**: Dashboard personal
- **Funciones**:
  - Ver sus Pokémon capturados
  - Gestionar sus Pokémon (favoritos, entrenar, liberar)
  - Ver estadísticas personales
  - Filtrar y buscar sus Pokémon

## 🔧 Servicios (Lógica de Negocio)

### AuthService
```typescript
// Maneja toda la lógica de autenticación
- login(credentials)     // Iniciar sesión
- logout()              // Cerrar sesión
- isAuthenticated()     // Verificar si está autenticado
- getCurrentUser()     // Obtener usuario actual
- isAdmin()            // Verificar si es admin
- isEntrenador()       // Verificar si es entrenador
```

### EntrenadoresService
```typescript
// Maneja operaciones con entrenadores
- getAllEntrenadores()           // Obtener todos los entrenadores
- getEntrenadorById(id)         // Obtener entrenador por ID
- getPokemonesByEntrenador(id)  // Pokémon de un entrenador
- createEntrenador(data)        // Crear nuevo entrenador
- updateEntrenador(id, data)    // Actualizar entrenador
- deleteEntrenador(id)          // Eliminar entrenador
```

### PokemonesService
```typescript
// Maneja operaciones con Pokémon
- getPokemonesByEntrenador(id)  // Pokémon de un entrenador
- getPokemonById(id)           // Obtener Pokémon por ID
- capturarPokemon(data)        // Capturar nuevo Pokémon
- liberarPokemon(id)           // Liberar Pokémon
- updatePokemon(id, data)      // Actualizar Pokémon
- entrenarPokemon(id)          // Entrenar Pokémon
```

## 🛣️ Rutas del Sistema

### Rutas Públicas
- `/` - Página de inicio
- `/login` - Página de login

### Rutas Protegidas
- `/admin/dashboard` - Panel de administración
- `/entrenador/dashboard` - Panel de entrenador
- `/dashboard` - Redirige según el rol del usuario

### Protección de Rutas
- **Guards**: Verifican autenticación y roles
- **Redirección automática**: Según el rol del usuario
- **Protección de rutas**: Solo usuarios autenticados pueden acceder

## 📊 Datos Simulados

### usuarios.json
```json
{
  "usuarios": [
    {
      "id": 1,
      "nombre": "Ash",
      "apellido": "Ketchum",
      "email": "ash@centro-pokemon.com",
      "password": "pikachu123",
      "rol": "admin",
      "activo": true
    }
  ]
}
```

### entrenadores.json
```json
{
  "entrenadores": [
    {
      "id": 1,
      "nombre": "Ash",
      "apellido": "Ketchum",
      "email": "ash@centro-pokemon.com",
      "region": "Kanto",
      "nivel": 85,
      "totalPokemones": 12
    }
  ]
}
```

### pokemones.json
```json
{
  "pokemones": [
    {
      "id": 1,
      "nombre": "Pikachu",
      "numero": 25,
      "tipo": ["Eléctrico"],
      "nivel": 50,
      "entrenadorId": 1,
      "favorito": true
    }
  ]
}
```

## 🎨 Componentes Vue

### Componentes Base (UI)
- **Button.vue**: Botón reutilizable con variantes
- **Card.vue**: Tarjeta reutilizable con slots
- **Input.vue**: Input reutilizable con validación

### Componentes Específicos
- **EntrenadoresTable.vue**: Tabla para administradores
- **PokemonCard.vue**: Tarjeta de Pokémon para entrenadores

## 🔐 Autenticación

### Flujo de Login
1. Usuario ingresa credenciales
2. AuthService valida credenciales
3. Se guarda token y datos en localStorage
4. Redirección según rol:
   - Admin → `/admin/dashboard`
   - Entrenador → `/entrenador/dashboard`

### Protección de Rutas
- **beforeEach guard**: Verifica autenticación
- **Meta roles**: Define qué roles pueden acceder
- **Redirección automática**: Según rol del usuario

## 📱 Vistas Principales

### AdminDashboardView
- **Estadísticas generales**: Total de entrenadores, Pokémon, etc.
- **Tabla de entrenadores**: Con ordenamiento y filtros
- **Modal de Pokémon**: Ver Pokémon de cada entrenador
- **Acciones**: Ver, editar, eliminar entrenadores

### EntrenadorDashboardView
- **Estadísticas personales**: Sus Pokémon, nivel promedio, etc.
- **Grid de Pokémon**: Cards con sus Pokémon
- **Filtros**: Por tipo, búsqueda por nombre
- **Acciones**: Ver detalles, favoritos, entrenar, liberar

## 🎓 Conceptos Vue.js Enseñados

### Directivas
- `v-for`: Iterar sobre arrays
- `v-if/v-else`: Renderizado condicional
- `v-model`: Binding bidireccional
- `:class`: Clases dinámicas
- `@click`: Eventos

### Composables
- `ref()`: Reactividad para valores primitivos
- `reactive()`: Reactividad para objetos
- `computed()`: Propiedades calculadas
- `onMounted()`: Ciclo de vida

### Componentes
- **Props**: Datos que recibe el componente
- **Emits**: Eventos que emite el componente
- **Slots**: Contenido personalizable
- **Scoped styles**: Estilos encapsulados

### Servicios
- **Separación de responsabilidades**
- **Reutilización de código**
- **Manejo de estado**
- **Comunicación con APIs**

## 🚀 Cómo Usar

### Para Estudiantes
1. **Explora la estructura**: Revisa cada carpeta y archivo
2. **Lee los comentarios**: Cada archivo tiene comentarios explicativos
3. **Modifica y experimenta**: Cambia valores y ve qué pasa
4. **Agrega funcionalidades**: Implementa nuevas características

### Para Profesores
1. **Explica la estructura**: Muestra cómo está organizado
2. **Demuestra conceptos**: Usa ejemplos del código
3. **Guía la práctica**: Ayuda a implementar nuevas funcionalidades
4. **Explica patrones**: Arquitectura, servicios, componentes

## 🔧 Comandos Útiles

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Linter
npm run lint
```

## 📚 Recursos Adicionales

- **Vue.js Docs**: https://vuejs.org/
- **TypeScript**: https://www.typescriptlang.org/
- **Vue Router**: https://router.vuejs.org/
- **Composition API**: https://vuejs.org/guide/extras/composition-api-faq.html

---

¡Este proyecto está diseñado para ser educativo y fácil de entender! Cada línea de código tiene comentarios explicativos para ayudar a los estudiantes a aprender Vue.js paso a paso. 🎓✨
