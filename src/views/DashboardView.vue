<template>
  <div class="dashboard-page">
    <div class="container">
      <div class="dashboard-page__header">
        <h1 class="dashboard-page__title">Dashboard</h1>
        <p class="dashboard-page__subtitle">
          Bienvenido al Centro Pokémon
        </p>
      </div>
      
      <div class="coming-soon">
        <div class="coming-soon__icon">🏠</div>
        <h2 class="coming-soon__title">Próximamente</h2>
        <p class="coming-soon__description">
          El dashboard estará disponible pronto.
        </p>
        <Button variant="primary" @click="() => router.push('/')">
          Volver al Inicio
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import Button from '@/components/ui/Button.vue'

const router = useRouter()
</script>

<style scoped>
.dashboard-page {
  padding: var(--spacing-3xl) 0;
  min-height: 60vh;
}

.dashboard-page__header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.dashboard-page__title {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.dashboard-page__subtitle {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
}

.coming-soon {
  text-align: center;
  padding: var(--spacing-3xl);
  background: var(--bg-white);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
  max-width: 500px;
  margin: 0 auto;
}

.coming-soon__icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-lg);
}

.coming-soon__title {
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.coming-soon__description {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--spacing-xl);
}
</style>
