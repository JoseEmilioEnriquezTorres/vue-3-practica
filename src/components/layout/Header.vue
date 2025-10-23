<template>
  <header class="pokemon-header">
    <div class="container">
      <div class="pokemon-header__content">
        <!-- Logo -->
        <div class="pokemon-header__logo">
          <img 
            src="/favicon.ico" 
            alt="Centro Pokémon" 
            class="pokemon-header__logo-img"
          >
          <h1 class="pokemon-header__title">Centro Pokémon</h1>
        </div>

        <!-- Navigation -->
        <nav class="pokemon-header__nav">
          <ul class="pokemon-header__nav-list">
            <li class="pokemon-header__nav-item">
              <router-link to="/" class="pokemon-header__nav-link">
                Inicio
              </router-link>
            </li>
            <li class="pokemon-header__nav-item">
              <router-link to="/entrenadores" class="pokemon-header__nav-link">
                Entrenadores
              </router-link>
            </li>
            <li class="pokemon-header__nav-item">
              <router-link to="/pokemon" class="pokemon-header__nav-link">
                Pokédex
              </router-link>
            </li>
            <li class="pokemon-header__nav-item">
              <router-link to="/noticias" class="pokemon-header__nav-link">
                Noticias
              </router-link>
            </li>
          </ul>
        </nav>

        <!-- Actions -->
        <div class="pokemon-header__actions">
          <Button variant="outline" size="sm">
            Iniciar Sesión
          </Button>
          <Button variant="primary" size="sm">
            Registrarse
          </Button>
        </div>

        <!-- Mobile Menu Toggle -->
        <button 
          class="pokemon-header__mobile-toggle"
          @click="toggleMobileMenu"
          :class="{ 'pokemon-header__mobile-toggle--active': isMobileMenuOpen }"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div 
        class="pokemon-header__mobile-menu"
        :class="{ 'pokemon-header__mobile-menu--open': isMobileMenuOpen }"
      >
        <nav class="pokemon-header__mobile-nav">
          <ul class="pokemon-header__mobile-nav-list">
            <li class="pokemon-header__mobile-nav-item">
              <router-link to="/" class="pokemon-header__mobile-nav-link">
                Inicio
              </router-link>
            </li>
            <li class="pokemon-header__mobile-nav-item">
              <router-link to="/entrenadores" class="pokemon-header__mobile-nav-link">
                Entrenadores
              </router-link>
            </li>
            <li class="pokemon-header__mobile-nav-item">
              <router-link to="/pokemon" class="pokemon-header__mobile-nav-link">
                Pokédex
              </router-link>
            </li>
            <li class="pokemon-header__mobile-nav-item">
              <router-link to="/noticias" class="pokemon-header__mobile-nav-link">
                Noticias
              </router-link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<style scoped>
.pokemon-header {
  background: var(--bg-white);
  box-shadow: var(--shadow-md);
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}

.pokemon-header__content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md) 0;
}

.pokemon-header__logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.pokemon-header__logo-img {
  width: 40px;
  height: 40px;
  border-radius: var(--border-radius-full);
}

.pokemon-header__title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--pokemon-red);
  margin: 0;
}

.pokemon-header__nav {
  display: flex;
}

.pokemon-header__nav-list {
  display: flex;
  list-style: none;
  gap: var(--spacing-lg);
  margin: 0;
  padding: 0;
}

.pokemon-header__nav-link {
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 500;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius-md);
  transition: all var(--transition-fast);
}

.pokemon-header__nav-link:hover,
.pokemon-header__nav-link.router-link-active {
  color: var(--pokemon-red);
  background: rgba(231, 76, 60, 0.1);
}

.pokemon-header__actions {
  display: flex;
  gap: var(--spacing-sm);
}

.pokemon-header__mobile-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--spacing-sm);
}

.pokemon-header__mobile-toggle span {
  width: 25px;
  height: 3px;
  background: var(--text-primary);
  margin: 3px 0;
  transition: var(--transition-fast);
  border-radius: 2px;
}

.pokemon-header__mobile-toggle--active span:nth-child(1) {
  transform: rotate(-45deg) translate(-5px, 6px);
}

.pokemon-header__mobile-toggle--active span:nth-child(2) {
  opacity: 0;
}

.pokemon-header__mobile-toggle--active span:nth-child(3) {
  transform: rotate(45deg) translate(-5px, -6px);
}

.pokemon-header__mobile-menu {
  display: none;
  background: var(--bg-white);
  border-top: 1px solid #e0e0e0;
  max-height: 0;
  overflow: hidden;
  transition: max-height var(--transition-normal);
}

.pokemon-header__mobile-menu--open {
  max-height: 300px;
}

.pokemon-header__mobile-nav-list {
  list-style: none;
  margin: 0;
  padding: var(--spacing-md) 0;
}

.pokemon-header__mobile-nav-item {
  border-bottom: 1px solid #f0f0f0;
}

.pokemon-header__mobile-nav-link {
  display: block;
  padding: var(--spacing-md);
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 500;
  transition: all var(--transition-fast);
}

.pokemon-header__mobile-nav-link:hover {
  background: var(--bg-light);
  color: var(--pokemon-red);
}

/* Responsive */
@media (max-width: 768px) {
  .pokemon-header__nav,
  .pokemon-header__actions {
    display: none;
  }

  .pokemon-header__mobile-toggle {
    display: flex;
  }

  .pokemon-header__mobile-menu {
    display: block;
  }
}
</style>
