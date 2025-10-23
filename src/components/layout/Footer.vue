<template>
  <footer class="pokemon-footer">
    <div class="container">
      <div class="pokemon-footer__content">
        <!-- Logo y descripción -->
        <div class="pokemon-footer__brand">
          <div class="pokemon-footer__logo">
            <img 
              src="/favicon.ico" 
              alt="Centro Pokémon" 
              class="pokemon-footer__logo-img"
            >
            <h3 class="pokemon-footer__title">Centro Pokémon</h3>
          </div>
          <p class="pokemon-footer__description">
            El lugar donde los entrenadores pueden gestionar sus Pokémon, 
            consultar información y mantenerse al día con las últimas noticias del mundo Pokémon.
          </p>
        </div>

        <!-- Enlaces rápidos -->
        <div class="pokemon-footer__section">
          <h4 class="pokemon-footer__section-title">Enlaces Rápidos</h4>
          <ul class="pokemon-footer__links">
            <li><router-link to="/" class="pokemon-footer__link">Inicio</router-link></li>
            <li><router-link to="/entrenadores" class="pokemon-footer__link">Entrenadores</router-link></li>
            <li><router-link to="/pokemon" class="pokemon-footer__link">Pokédex</router-link></li>
            <li><router-link to="/noticias" class="pokemon-footer__link">Noticias</router-link></li>
          </ul>
        </div>

        <!-- Servicios -->
        <div class="pokemon-footer__section">
          <h4 class="pokemon-footer__section-title">Servicios</h4>
          <ul class="pokemon-footer__links">
            <li><a href="#" class="pokemon-footer__link">Curación de Pokémon</a></li>
            <li><a href="#" class="pokemon-footer__link">Almacenamiento</a></li>
            <li><a href="#" class="pokemon-footer__link">Intercambio</a></li>
            <li><a href="#" class="pokemon-footer__link">Entrenamiento</a></li>
          </ul>
        </div>

        <!-- Contacto -->
        <div class="pokemon-footer__section">
          <h4 class="pokemon-footer__section-title">Contacto</h4>
          <div class="pokemon-footer__contact">
            <p class="pokemon-footer__contact-item">
              <span class="pokemon-footer__contact-icon">📍</span>
              Ciudad Paleta, Región Kanto
            </p>
            <p class="pokemon-footer__contact-item">
              <span class="pokemon-footer__contact-icon">📞</span>
              (555) POKEMON
            </p>
            <p class="pokemon-footer__contact-item">
              <span class="pokemon-footer__contact-icon">✉️</span>
              info@centropokemon.com
            </p>
          </div>
        </div>
      </div>

      <!-- Línea divisoria -->
      <div class="pokemon-footer__divider"></div>

      <!-- Copyright -->
      <div class="pokemon-footer__bottom">
        <p class="pokemon-footer__copyright">
          © 2024 Centro Pokémon. Todos los derechos reservados.
        </p>
        <div class="pokemon-footer__social">
          <a href="#" class="pokemon-footer__social-link" aria-label="Facebook">
            📘
          </a>
          <a href="#" class="pokemon-footer__social-link" aria-label="Twitter">
            🐦
          </a>
          <a href="#" class="pokemon-footer__social-link" aria-label="Instagram">
            📷
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// No se necesitan props o lógica adicional para este componente
</script>

<style scoped>
.pokemon-footer {
  background: var(--bg-primary);
  color: var(--text-white);
  margin-top: var(--spacing-3xl);
}

.pokemon-footer__content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--spacing-xl);
  padding: var(--spacing-3xl) 0 var(--spacing-xl);
}

.pokemon-footer__brand {
  max-width: 300px;
}

.pokemon-footer__logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.pokemon-footer__logo-img {
  width: 32px;
  height: 32px;
  border-radius: var(--border-radius-full);
}

.pokemon-footer__title {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--pokemon-yellow);
  margin: 0;
}

.pokemon-footer__description {
  color: var(--text-light);
  line-height: 1.6;
  margin: 0;
}

.pokemon-footer__section-title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--pokemon-yellow);
  margin-bottom: var(--spacing-md);
}

.pokemon-footer__links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.pokemon-footer__links li {
  margin-bottom: var(--spacing-sm);
}

.pokemon-footer__link {
  color: var(--text-light);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.pokemon-footer__link:hover {
  color: var(--pokemon-yellow);
}

.pokemon-footer__contact {
  margin: 0;
}

.pokemon-footer__contact-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
  color: var(--text-light);
}

.pokemon-footer__contact-icon {
  font-size: var(--font-size-lg);
}

.pokemon-footer__divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
  margin: var(--spacing-xl) 0;
}

.pokemon-footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--spacing-xl);
}

.pokemon-footer__copyright {
  color: var(--text-light);
  margin: 0;
}

.pokemon-footer__social {
  display: flex;
  gap: var(--spacing-md);
}

.pokemon-footer__social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--border-radius-full);
  text-decoration: none;
  font-size: var(--font-size-lg);
  transition: all var(--transition-fast);
}

.pokemon-footer__social-link:hover {
  background: var(--pokemon-yellow);
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .pokemon-footer__content {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
    padding: var(--spacing-xl) 0;
  }

  .pokemon-footer__bottom {
    flex-direction: column;
    gap: var(--spacing-md);
    text-align: center;
  }
}
</style>
