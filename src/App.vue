<script setup lang="ts">
</script>

<template>
  <RouterView /> <!--esto es una etiqueta de vue para renderizar la ruta según el router referenciando en el archivo de rutas-->
</template>

<style>
/** La etiqueta <style> es una etiqueta de vue para aplicar estilos al componente, inyecto vars globales para usar en cada componente*/

@import '@/assets/styles/variables.css'; /** importar esto aqui ayuda a no tener que importar en cada componente*/
@import '@/assets/styles/base.css'; /** importar esto aqui ayuda a no tener que importar en cada componente*/
@import '@/assets/styles/forms.css'; /** estilos reutilizables para formularios*/

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>
