<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero__content">
          <div class="hero__text">
            <h1 class="hero__title">
              ¡Bienvenido al 
              <span class="hero__title-highlight">Centro Pokémon</span>!
            </h1>
            <p class="hero__description">
              El lugar donde los entrenadores pueden gestionar sus Pokémon, 
              consultar información actualizada y mantenerse al día con las 
              últimas noticias del mundo Pokémon.
            </p>
            <div class="hero__actions">

              <!-- @click es una etiqueta de vue para llamar a la función goToLogin-->
              <!-- :disabled es una etiqueta de vue para deshabilitar el botón-->
              <Button 
                variant="primary" 
                size="lg" 
                class="hero__button"
                @click="goToLogin"     
                :disabled="false"
              >
                Iniciar Sesión
              </Button>

              <!-- @click es una etiqueta de vue para llamar a la función goToPokemon-->
              <Button 
                variant="outline" 
                size="lg" 
                class="hero__button"
                @click="goToPokemon"
              >
                Explorar Pokémon
              </Button>
            </div>
          </div>
          <div class="hero__image">
            <div class="hero__pokemon-container">
              <div class="hero__pokemon hero__pokemon--pikachu">⚡</div>
              <div class="hero__pokemon hero__pokemon--charizard">🔥</div>
              <div class="hero__pokemon hero__pokemon--blastoise">💧</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Noticias Section -->
    <section class="news-section">
      <div class="container">
        <div class="news-section__header">
          <h2 class="news-section__title">Últimas Noticias del Mundo Pokémon</h2>
          <p class="news-section__subtitle">
            Mantente informado sobre los eventos más importantes
          </p>
        </div>

        <div class="news-grid">
          <!-- v-for es una etiqueta de vue para iterar sobre el array newsData-->
          <!-- :key es una etiqueta de vue para identificar el elemento del array-->
          <!-- variant="elevated" es una directiva de vue para aplicar un elevado al card-->
          <!-- hover es una directiva de vue para aplicar un hover al card-->
          <Card 
            v-for="news in newsData" 
            :key="news.id"
            variant="elevated"
            hover
            class="news-card"
          >
            <template #header>
              <div class="news-card__header">

                <!-- al poner : antes de una propiedad podras usar un valor dinámico de la propiedad-->
                 <!-- los {{}} es para  insertar el valor de la propiedad en el DOM-->
                <span class="news-card__category" :class="`news-card__category--${news.category}`">
                  {{ news.category }}
                </span>
                <span class="news-card__date">{{ news.date }}</span>
              </div>
            </template>

            <div class="news-card__content">
              <h3 class="news-card__title">{{ news.title }}</h3>
              <p class="news-card__excerpt">{{ news.excerpt }}</p>
              <div class="news-card__tags">
                <span 
                  v-for="tag in news.tags" 
                  :key="tag"
                  class="news-card__tag"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <template #footer>
              <div class="news-card__footer">
                <Button variant="outline" size="sm">
                  Leer más
                </Button>
              </div>
            </template>
          </Card>
        </div>
      </div>
    </section>

    <!-- Servicios Section -->
    <section class="services-section">
      <div class="container">
        <div class="services-section__header">
          <h2 class="services-section__title">Nuestros Servicios</h2>
          <p class="services-section__subtitle">
            Todo lo que necesitas para cuidar a tus Pokémon
          </p>
        </div>

        <div class="services-grid">
          <Card 
            v-for="service in servicesData" 
            :key="service.id"
            variant="default"
            hover
            class="service-card"
          >
            <div class="service-card__icon">{{ service.icon }}</div>
            <h3 class="service-card__title">{{ service.title }}</h3>
            <p class="service-card__description">{{ service.description }}</p>
            <Button variant="primary" size="sm" class="service-card__button">
              {{ service.buttonText }}
            </Button>
          </Card>
        </div>
      </div>
    </section>

    <!-- Estadísticas Section -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div 
            v-for="stat in statsData" 
            :key="stat.id"
            class="stat-item"
          >
            <div class="stat-item__icon">{{ stat.icon }}</div>
            <div class="stat-item__number">{{ stat.number }}</div>
            <div class="stat-item__label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue' // ref es una función de vue para convertir un valor en reactivo
import { useRouter } from 'vue-router' // useRouter es una función de vue-router para navegar entre las rutas
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import { ROUTES } from '@/constants'

const router = useRouter()

// Funciones de navegación
const goToLogin = () => {
  router.push(ROUTES.LOGIN)
}

const goToPokemon = () => {
  router.push(ROUTES.POKEMON)
}


// Datos de noticias

// estos son los arrays de datos que se van a mostrar en el componente, se
// envuelven en un ref para que sean reactivos y se actualizen automáticamente
// cuando se modifiquen los datos
const newsData = ref([
  {
    id: 1,
    title: 'Nuevo Pokémon descubierto en la región de Paldea',
    excerpt: 'Los investigadores han confirmado el avistamiento de un Pokémon legendario en las montañas de Paldea. Los entrenadores locales reportan haber visto una criatura de color dorado con poderes extraordinarios.',
    category: 'Descubrimiento',
    date: '15 Nov 2024',
    tags: ['Paldea', 'Legendario', 'Investigación']
  },
  {
    id: 2,
    title: 'Liga Pokémon anuncia nuevo torneo internacional',
    excerpt: 'La Liga Pokémon ha anunciado la celebración del Campeonato Mundial 2025, que se llevará a cabo en la Ciudad de Lumiose. Se espera la participación de más de 1000 entrenadores de todo el mundo.',
    category: 'Competencia',
    date: '12 Nov 2024',
    tags: ['Liga', 'Torneo', 'Competencia']
  },
  {
    id: 3,
    title: 'Centro de Investigación desarrolla nueva Pokéball',
    excerpt: 'Los científicos del Centro de Investigación han desarrollado una nueva generación de Pokéballs con mayor tasa de captura y características especiales para diferentes tipos de Pokémon.',
    category: 'Tecnología',
    date: '10 Nov 2024',
    tags: ['Tecnología', 'Pokéball', 'Investigación']
  },
  {
    id: 4,
    title: 'Equipo Rocket reportado en Ciudad Azafrán',
    excerpt: 'Las autoridades han reportado actividad sospechosa del Equipo Rocket en los alrededores de Ciudad Azafrán. Se recomienda a los entrenadores mantenerse alerta y reportar cualquier actividad sospechosa.',
    category: 'Seguridad',
    date: '8 Nov 2024',
    tags: ['Equipo Rocket', 'Seguridad', 'Alerta']
  },
  {
    id: 5,
    title: 'Festival de Primavera en Ciudad Celeste',
    excerpt: 'La Ciudad Celeste celebrará su tradicional Festival de Primavera con actividades especiales, concursos de belleza Pokémon y exhibiciones de arte. El evento durará toda la semana.',
    category: 'Evento',
    date: '5 Nov 2024',
    tags: ['Festival', 'Ciudad Celeste', 'Arte']
  },
  {
    id: 6,
    title: 'Profesor Oak presenta nueva investigación sobre evolución',
    excerpt: 'El Profesor Oak ha publicado un estudio revolucionario sobre los mecanismos de evolución de los Pokémon, revelando nuevos datos sobre las condiciones que desencadenan las transformaciones.',
    category: 'Ciencia',
    date: '3 Nov 2024',
    tags: ['Profesor Oak', 'Evolución', 'Ciencia']
  }
])

// Datos de servicios
const servicesData = ref([
  {
    id: 1,
    icon: '🏥',
    title: 'Curación de Pokémon',
    description: 'Cura completamente a tus Pokémon y restaura todos sus puntos de salud y PP.',
    buttonText: 'Curar Pokémon'
  },
  {
    id: 2,
    icon: '📦',
    title: 'Almacenamiento',
    description: 'Guarda tus Pokémon de forma segura en nuestro sistema de almacenamiento.',
    buttonText: 'Gestionar'
  },
  {
    id: 3,
    icon: '🔄',
    title: 'Intercambio',
    description: 'Intercambia Pokémon con otros entrenadores de todo el mundo.',
    buttonText: 'Intercambiar'
  },
  {
    id: 4,
    icon: '💪',
    title: 'Entrenamiento',
    description: 'Mejora las estadísticas de tus Pokémon con nuestros programas de entrenamiento.',
    buttonText: 'Entrenar'
  }
])

// Datos de estadísticas
const statsData = ref([
  {
    id: 1,
    icon: '👥',
    number: '10,000+',
    label: 'Entrenadores Registrados'
  },
  {
    id: 2,
    icon: '⚡',
    number: '1,000+',
    label: 'Pokémon Únicos'
  },
  {
    id: 3,
    icon: '🏆',
    number: '500+',
    label: 'Torneos Realizados'
  },
  {
    id: 4,
    icon: '🌍',
    number: '50+',
    label: 'Regiones Cubiertas'
  }
])
</script>

<style scoped>
.home-page {
  min-height: 100vh;
}

/* Hero Section */
.hero {
  background: var(--gradient-primary);
  color: var(--text-white);
  padding: var(--spacing-3xl) 0;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="20" cy="20" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="80" cy="40" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="40" cy="80" r="1.5" fill="rgba(255,255,255,0.1)"/></svg>');
  animation: float 20s infinite linear;
}

@keyframes float {
  0% { transform: translateY(0px); }
  100% { transform: translateY(-100px); }
}

.hero__content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero__title {
  font-size: var(--font-size-5xl);
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: var(--spacing-lg);
}

.hero__title-highlight {
  color: var(--pokemon-yellow);
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.hero__description {
  font-size: var(--font-size-lg);
  line-height: 1.6;
  margin-bottom: var(--spacing-xl);
  opacity: 0.9;
}

.hero__actions {
  display: flex;
  gap: var(--spacing-md);
}

.hero__button {
  min-width: 160px;
}

.hero__image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero__pokemon-container {
  position: relative;
  width: 300px;
  height: 300px;
}

.hero__pokemon {
  position: absolute;
  font-size: 4rem;
  animation: bounce 2s infinite;
}

.hero__pokemon--pikachu {
  top: 20%;
  left: 20%;
  animation-delay: 0s;
}

.hero__pokemon--charizard {
  top: 10%;
  right: 20%;
  animation-delay: 0.5s;
}

.hero__pokemon--blastoise {
  bottom: 20%;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 1s;
}

/* News Section */
.news-section {
  padding: var(--spacing-3xl) 0;
  background: var(--bg-light);
}

.news-section__header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.news-section__title {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.news-section__subtitle {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: var(--spacing-xl);
}

.news-card {
  transition: all var(--transition-normal);
}

.news-card:hover {
  transform: translateY(-8px);
}

.news-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
}

.news-card__category {
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: uppercase;
}

.news-card__category--Descubrimiento {
  background: var(--pokemon-yellow);
  color: var(--text-primary);
}

.news-card__category--Competencia {
  background: var(--pokemon-red);
  color: var(--text-white);
}

.news-card__category--Tecnología {
  background: var(--pokemon-blue);
  color: var(--text-white);
}

.news-card__category--Seguridad {
  background: var(--pokemon-orange);
  color: var(--text-white);
}

.news-card__category--Evento {
  background: var(--pokemon-purple);
  color: var(--text-white);
}

.news-card__category--Ciencia {
  background: var(--pokemon-green);
  color: var(--text-white);
}

.news-card__date {
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

.news-card__title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
  line-height: 1.3;
}

.news-card__excerpt {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--spacing-md);
}

.news-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-md);
}

.news-card__tag {
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--bg-light);
  color: var(--text-secondary);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-xs);
  border: 1px solid #e0e0e0;
}

.news-card__footer {
  display: flex;
  justify-content: flex-end;
}

/* Services Section */
.services-section {
  padding: var(--spacing-3xl) 0;
  background: var(--bg-white);
}

.services-section__header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.services-section__title {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.services-section__subtitle {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-xl);
}

.service-card {
  text-align: center;
  padding: var(--spacing-xl);
}

.service-card__icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.service-card__title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.service-card__description {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--spacing-lg);
}

.service-card__button {
  width: 100%;
}

/* Stats Section */
.stats-section {
  padding: var(--spacing-3xl) 0;
  background: var(--gradient-secondary);
  color: var(--text-white);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-xl);
}

.stat-item {
  text-align: center;
  padding: var(--spacing-lg);
}

.stat-item__icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.stat-item__number {
  font-size: var(--font-size-4xl);
  font-weight: 800;
  color: var(--pokemon-yellow);
  margin-bottom: var(--spacing-sm);
}

.stat-item__label {
  font-size: var(--font-size-lg);
  font-weight: 500;
  opacity: 0.9;
}

/* Responsive */
@media (max-width: 768px) {
  .hero__content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero__title {
    font-size: var(--font-size-3xl);
  }

  .hero__actions {
    flex-direction: column;
    align-items: center;
  }

  .hero__button {
    width: 100%;
    max-width: 200px;
  }

  .news-grid,
  .services-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
