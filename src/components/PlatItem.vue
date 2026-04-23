<script setup>
defineProps(['plat']);

const emit = defineEmits(['ajouter']);
</script>

<template>
  <div class="plat-card">
    <slot name="badge"></slot>
    
    <h3>{{ plat.nom }}</h3>
    <p>{{ plat.description }}</p>
    <p><strong>Prix : {{ plat.prix }}€</strong></p>
    
    <button @click="emit('ajouter', plat)">Ajouter au panier</button>
  </div>
</template>

<style scoped>
.plat-card {
  border: 1px solid #ddd;
  padding: 15px;
  margin: 10px;
  border-radius: 8px;
  width: 200px;
  display: inline-block;
  vertical-align: top;
}
button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
}
</style>