<script setup>
import { ref, provide } from 'vue';

const commandes = ref([]);

const panier = ref([]);

const ajouterAuPanier = (plat) => {
  const existant = panier.value.find(item => item.id === plat.id);
  if (existant) {
    existant.quantite++;
  } else {
    panier.value.push({ ...plat, quantite: 1 });
  }
};

provide('panier', panier);
provide('ajouterAuPanier', ajouterAuPanier);
provide('commandes', commandes);
</script>

<template>
  <div id="app">
    <nav>
      <router-link to="/">Accueil</router-link> | 
      <router-link to="/menu">Menu</router-link> |
      <router-link to="/panier">Panier ({{ panier.length }})</router-link> |
      <router-link to="/admin">Admin</router-link>
    </nav>
    
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

#app { font-family: sans-serif; text-align: center; color: #2c3e50; }
nav { padding: 30px; background-color: #f8f9fa; }
nav a { margin: 0 10px; font-weight: bold; color: #2c3e50; text-decoration: none; }
nav a.router-link-exact-active { color: #42b983; }
</style>