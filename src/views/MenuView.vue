<script setup>
import { ref, inject } from 'vue';
import PlatItem from '../components/PlatItem.vue';

const ajouterAuPanier = inject('ajouterAuPanier');

const plats = ref([
  { id: 1, nom: 'Pizza Margherita', prix: 12, description: 'Tomate, mozzarella, basilic.', nouveau: true },
  { id: 2, nom: 'Pâtes Carbonara', prix: 15, description: 'Lardons, crème, œuf, parmesan.', nouveau: false },
  { id: 3, nom: 'Salade César', prix: 10, description: 'Poulet grillé, croûtons, sauce césar.', nouveau: false }
]);

const showToast = ref(false);
const toastMessage = ref('');

const handleAjout = (plat) => {
  ajouterAuPanier(plat);
  toastMessage.value = `${plat.nom} ajouté au panier !`;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 2000);
};
</script>

<template>
  <div class="menu-page">
    <h1>Notre Carte</h1>
    <div class="plats-container">
      <PlatItem 
        v-for="plat in plats" 
        :key="plat.id" 
        :plat="plat"
        @ajouter="handleAjout"
      >
        <template #badge v-if="plat.nouveau">
          <span class="badge">Nouveau !</span>
        </template>
      </PlatItem>
    </div>

    <Transition name="toast">
      <div v-if="showToast" class="toast">
        {{ toastMessage }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.plats-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}
.badge {
  background-color: #ff9800;
  color: white;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 0.8em;
}
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #42b983;
  color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 1000;
}
.toast-enter-active, .toast-leave-active {
  transition: all 0.5s ease;
}
.toast-enter-from, .toast-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>