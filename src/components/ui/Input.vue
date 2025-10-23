<template>
  <div class="pokemon-input" :class="inputWrapperClasses">
    <label 
      v-if="label" 
      :for="inputId" 
      class="pokemon-input__label"
    >
      {{ label }}
      <span v-if="required" class="pokemon-input__required">*</span>
    </label>
    
    <div class="pokemon-input__container">
      <input
        :id="inputId"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :class="inputClasses"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />
      
      <div v-if="$slots.prefix" class="pokemon-input__prefix">
        <slot name="prefix" />
      </div>
      
      <div v-if="$slots.suffix" class="pokemon-input__suffix">
        <slot name="suffix" />
      </div>
    </div>
    
    <div v-if="error" class="pokemon-input__error">
      {{ error }}
    </div>
    
    <div v-if="hint && !error" class="pokemon-input__hint">
      {{ hint }}
    </div>
  </div>
</template>

<script setup lang="ts">
/*
      computed crea una propiedad que depende de otros datos 
      reactivos (ref, reactive) y se recalcula automáticamente cuando cambien sus dependencias.

      Es como una función que siempre devuelve el valor actualizado.

      --------------------------

      useSlots() te da acceso a los slots que el padre pasó al componente hijo.
*/
import { computed, ref, useSlots } from 'vue'


// interface es una forma de definir el tipo de datos que se va a usar en el componente
// Props es una forma de definir las propiedades que se van a usar en el componente
interface Props {
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  label?: string
  placeholder?: string
  error?: string
  hint?: string
  disabled?: boolean
  required?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'outlined' | 'filled'
  fullWidth?: boolean
}

// interface es una forma de definir el tipo de datos que se va a usar en el componente
// Emits es una forma de definir los eventos que se van a emitir en el componente
interface Emits {
  (e: 'update:modelValue', value: string | number): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
}

// withDefaults es una función de Vue 3 + TypeScript que te permite definir valores por defecto para las props opcionales de un componente.
// defineProps es una función de vue para definir las propiedades del componente
const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  required: false,
  size: 'md',
  variant: 'default',
  fullWidth: false
})

const emit = defineEmits<Emits>() // defineEmits es una función de vue para definir los eventos que se van a emitir en el componente
const slots = useSlots() // se instancia para acceder a los slots del componente

const isFocused = ref(false)
const inputId = ref(`input-${Math.random().toString(36).substr(2, 9)}`)

const inputWrapperClasses = computed(() => [
  `pokemon-input--${props.size}`,
  `pokemon-input--${props.variant}`,
  {
    'pokemon-input--full-width': props.fullWidth,
    'pokemon-input--focused': isFocused.value,
    'pokemon-input--error': props.error,
    'pokemon-input--disabled': props.disabled
  }
])

const inputClasses = computed(() => [
  'pokemon-input__field',
  {
    'pokemon-input__field--with-prefix': !!slots.prefix,
    'pokemon-input__field--with-suffix': !!slots.suffix
  }
])


/*
Crea una función que se ejecuta cada vez que el usuario escribe en un <input>.

Cuando el usuario escribe en el <input>, se ejecuta la función handleInput.
La función se encarga de emitir el evento update:modelValue con el valor del <input>.
El valor del <input> se actualiza automáticamente en el estado del componente.
*/
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
// emit es una función de vue para emitir eventos en el componente
// llama a la función update:modelValue con el valor del <input>.
  emit('update:modelValue', target.value) 
}

const handleFocus = (event: FocusEvent) => {
  isFocused.value = true
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}
</script>

<style scoped>
.pokemon-input {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.pokemon-input__label {
  font-weight: 600;
  color: var(--text-primary);
  font-size: var(--font-size-sm);
}

.pokemon-input__required {
  color: var(--pokemon-red);
  margin-left: var(--spacing-xs);
}

.pokemon-input__container {
  position: relative;
  display: flex;
  align-items: center;
}

.pokemon-input__field {
  width: 100%;
  border: 2px solid #e0e0e0;
  border-radius: var(--border-radius-md);
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  color: var(--text-primary);
  background: var(--bg-white);
  transition: all var(--transition-fast);
  outline: none;
}

.pokemon-input__field:focus {
  border-color: var(--pokemon-blue);
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.pokemon-input__field:disabled {
  background: var(--bg-light);
  color: var(--text-light);
  cursor: not-allowed;
}

.pokemon-input__field--with-prefix {
  padding-left: 2.5rem;
}

.pokemon-input__field--with-suffix {
  padding-right: 2.5rem;
}

.pokemon-input__prefix,
.pokemon-input__suffix {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  pointer-events: none;
}

.pokemon-input__prefix {
  left: var(--spacing-md);
}

.pokemon-input__suffix {
  right: var(--spacing-md);
}

.pokemon-input__error {
  color: var(--pokemon-red);
  font-size: var(--font-size-sm);
  font-weight: 500;
}

.pokemon-input__hint {
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

/* Variantes */
.pokemon-input--default .pokemon-input__field {
  border-color: #e0e0e0;
}

.pokemon-input--outlined .pokemon-input__field {
  border-color: var(--pokemon-blue);
  background: transparent;
}

.pokemon-input--filled .pokemon-input__field {
  border-color: transparent;
  background: var(--bg-light);
}

.pokemon-input--filled .pokemon-input__field:focus {
  background: var(--bg-white);
  border-color: var(--pokemon-blue);
}

/* Estados */
.pokemon-input--error .pokemon-input__field {
  border-color: var(--pokemon-red);
}

.pokemon-input--error .pokemon-input__field:focus {
  border-color: var(--pokemon-red);
  box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
}

.pokemon-input--focused .pokemon-input__field {
  border-color: var(--pokemon-blue);
}

/* Tamaños */
.pokemon-input--sm .pokemon-input__field {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--font-size-sm);
  min-height: 32px;
}

.pokemon-input--md .pokemon-input__field {
  padding: var(--spacing-md) var(--spacing-lg);
  font-size: var(--font-size-base);
  min-height: 40px;
}

.pokemon-input--lg .pokemon-input__field {
  padding: var(--spacing-lg) var(--spacing-xl);
  font-size: var(--font-size-lg);
  min-height: 48px;
}

.pokemon-input--full-width {
  width: 100%;
}
</style>
