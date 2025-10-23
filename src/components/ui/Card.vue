<template>
  <div :class="cardClasses">
    <div v-if="slots.header" class="pokemon-card__header">
      <slot name="header" />
    </div>
    
    <div class="pokemon-card__body">
      <slot />
    </div>
    
    <div v-if="slots.footer" class="pokemon-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'

interface Props {
  variant?: 'default' | 'elevated' | 'outlined' | 'flat'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  padding: 'md',
  hover: false
})

const slots = useSlots()

const cardClasses = computed(() => [
  'pokemon-card',
  `pokemon-card--${props.variant}`,
  `pokemon-card--padding-${props.padding}`,
  {
    'pokemon-card--hover': props.hover
  }
])
</script>

<style scoped>
.pokemon-card {
  background: var(--bg-white);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  transition: all var(--transition-normal);
}

.pokemon-card--default {
  box-shadow: var(--shadow-sm);
  border: 1px solid #e0e0e0;
}

.pokemon-card--elevated {
  box-shadow: var(--shadow-lg);
  border: none;
}

.pokemon-card--outlined {
  box-shadow: none;
  border: 2px solid var(--pokemon-blue);
}

.pokemon-card--flat {
  box-shadow: none;
  border: none;
  background: var(--bg-light);
}

.pokemon-card--hover:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

/* Padding */
.pokemon-card--padding-none .pokemon-card__body {
  padding: 0;
}

.pokemon-card--padding-sm .pokemon-card__body {
  padding: var(--spacing-sm);
}

.pokemon-card--padding-md .pokemon-card__body {
  padding: var(--spacing-md);
}

.pokemon-card--padding-lg .pokemon-card__body {
  padding: var(--spacing-lg);
}

.pokemon-card__header {
  padding: var(--spacing-md);
  border-bottom: 1px solid #e0e0e0;
  background: var(--bg-light);
}

.pokemon-card__body {
  padding: var(--spacing-md);
}

.pokemon-card__footer {
  padding: var(--spacing-md);
  border-top: 1px solid #e0e0e0;
  background: var(--bg-light);
}
</style>
