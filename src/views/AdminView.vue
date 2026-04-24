<script setup>
import { inject } from 'vue';

const commandes = inject('commandes');

const marquerPrete = (commande) => {
  commande.statut = 'prête';
};
</script>

<template>
  <div class="admin-view">
    <h1>Gestion des Commandes (Admin)</h1>
    
    <div v-if="commandes.length === 0" class="no-orders">
      Aucune commande en cours.
    </div>
    
    <div v-else class="orders-list">
      <div v-for="commande in commandes" :key="commande.id" class="order-card" :class="{ 'ready': commande.statut === 'prête' }">
        <div class="order-header">
          <h3>Commande #{{ commande.id }}</h3>
          <span class="status-badge" :class="commande.statut">{{ commande.statut }}</span>
        </div>
        
        <div class="order-details">
          <p><strong>Date:</strong> {{ commande.date }}</p>
          <ul>
            <li v-for="item in commande.plats" :key="item.id">
              {{ item.quantite }}x {{ item.nom }}
            </li>
          </ul>
          <p class="total"><strong>Total:</strong> {{ commande.total.toFixed(2) }} €</p>
        </div>
        
        <button 
          v-if="commande.statut !== 'prête'" 
          @click="marquerPrete(commande)"
          class="btn-ready"
        >
          Marquer comme prête
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-view {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
}
.order-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  text-align: left;
  background: white;
}
.order-card.ready {
  border-color: #42b983;
  background-color: #f0fdf4;
}
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.5rem;
  margin-bottom: 1rem;
}
.order-header h3 { margin: 0; }
.status-badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  text-transform: uppercase;
  font-weight: bold;
}
.status-badge.en\ cours { background: #ffeeba; color: #856404; }
.status-badge.prête { background: #d4edda; color: #155724; }

.order-details ul {
  list-style: none;
  padding: 0;
}
.total {
  font-size: 1.1rem;
  border-top: 1px solid #eee;
  padding-top: 0.5rem;
}
.btn-ready {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}
.btn-ready:hover {
  background-color: #3aa876;
}
.no-orders {
  color: #888;
  margin-top: 2rem;
}
</style>
