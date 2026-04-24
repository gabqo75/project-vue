<template>
  <div class="panier-view">
    <h1 class="panier-title">🛒 Mon Panier</h1>

    <div v-if="panier.length === 0" class="panier-vide">
      <p>Votre panier est vide.</p>
      <RouterLink to="/menu" class="btn-menu">Voir le menu</RouterLink>
    </div>

    <div v-else class="panier-content">

      <div class="panier-liste">
        <Gourmet
          v-for="plat in panier"
          :key="plat.id"
          :plat="plat"
          @festoyons="augmenterQuantite"
          @diminuer="diminuerQuantite"
          @supprimer="supprimerPlat"
        >
          <template v-if="plat.nouveau" #victuaille>
            <span class="badge-nouveau">Nouveau</span>
          </template>
        </Gourmet>
      </div>

      <div class="panier-resume">
        <div class="resume-ligne">
          <span>Sous-total ({{ nbArticles }} article{{ nbArticles > 1 ? 's' : '' }})</span>
          <span>{{ total.toFixed(2) }} €</span>
        </div>

        <div v-if="total >= 30" class="resume-livraison">
          <span>Livraison</span>
          <span class="txt-green">Offerte 🎉</span>
        </div>
        <div v-else class="resume-livraison">
          <span>Livraison</span>
          <span>2.50 €</span>
        </div>

        <hr class="resume-sep" />

        <div class="resume-total">
          <strong>Total</strong>
          <strong>{{ totalAvecLivraison.toFixed(2) }} €</strong>
        </div>

        <button class="btn-commander" @click="finaliserCommande" :disabled="panier.length === 0">
          Finaliser la commande
        </button>

        <RouterLink to="/menu" class="btn-continuer">← Continuer les achats</RouterLink>
      </div>

    </div>

    <Transition name="toast">
      <div v-if="showToast" class="toast">
        ✅ Commande envoyée ! Bon appétit 🍽️
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { inject, ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Gourmet from '../components/Gourmet.vue'

const panier    = inject('panier')
const commandes = inject('commandes')
const router    = useRouter()

const showToast = ref(false)
const total     = ref(0)

const nbArticles = computed(() =>
  panier.value.reduce((acc, p) => acc + p.quantite, 0)
)

const totalAvecLivraison = computed(() =>
  total.value < 30 ? total.value + 2.5 : total.value
)

// Watcher : recalcule le total à chaque modification du panier
watch(
  panier,
  (liste) => {
    total.value = liste.reduce((acc, p) => acc + p.prix * p.quantite, 0)
  },
  { deep: true, immediate: true }
)

const augmenterQuantite = (plat) => {
  const item = panier.value.find(p => p.id === plat.id)
  if (item) item.quantite++
}

const diminuerQuantite = (plat) => {
  const item = panier.value.find(p => p.id === plat.id)
  if (!item) return
  if (item.quantite > 1) {
    item.quantite--
  } else {
    supprimerPlat(plat)
  }
}

const supprimerPlat = (plat) => {
  const index = panier.value.findIndex(p => p.id === plat.id)
  if (index !== -1) panier.value.splice(index, 1)
}

const finaliserCommande = () => {
  if (panier.value.length === 0) return

  commandes.value.push({
    id:     Date.now(),
    plats:  panier.value.map(p => ({ ...p })),
    total:  totalAvecLivraison.value,
    statut: 'en cours',
    date:   new Date().toLocaleString('fr-FR')
  })

  panier.value.splice(0, panier.value.length)

  showToast.value = true
  setTimeout(() => {
    showToast.value = false
    router.push('/')
  }, 2500)
}

onMounted(() => {
  console.log('Panier chargé –', panier.value.length, 'article(s)')
})
</script>

<style scoped>
.panier-view {
  max-width: 860px;
  margin: 2rem auto;
  padding: 0 1.2rem;
}
.panier-title {
  font-size: 1.8rem;
  color: #2c2c2c;
  margin-bottom: 1.5rem;
}
.panier-vide {
  text-align: center;
  padding: 3rem 1rem;
  color: #888;
}
.btn-menu {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.6rem 1.4rem;
  background: #c8a96e;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
}
.btn-menu:hover { background: #a8894e; }
.panier-content {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2rem;
  align-items: start;
}
@media (max-width: 640px) {
  .panier-content { grid-template-columns: 1fr; }
}
.panier-liste {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}
.panier-resume {
  background: #fafaf8;
  border: 1px solid #e8e0d5;
  border-radius: 14px;
  padding: 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}
.resume-ligne,
.resume-livraison,
.resume-total {
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;
  color: #444;
}
.resume-total {
  font-size: 1.1rem;
  color: #2c2c2c;
}
.resume-sep {
  border: none;
  border-top: 1px solid #e8e0d5;
  margin: 0.3rem 0;
}
.txt-green { color: #3a9e5f; font-weight: 600; }
.btn-commander {
  margin-top: 0.5rem;
  padding: 0.75rem;
  background: #c8a96e;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}
.btn-commander:hover:not(:disabled) { background: #a8894e; }
.btn-commander:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.btn-continuer {
  text-align: center;
  font-size: 0.85rem;
  color: #888;
  text-decoration: none;
}
.btn-continuer:hover { color: #c8a96e; }
.badge-nouveau {
  background: #e05252;
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 20px;
  text-transform: uppercase;
}
.toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.8rem 1.6rem;
  border-radius: 12px;
  background: #2c2c2c;
  color: #fff;
  font-weight: 600;
  z-index: 999;
  box-shadow: 0 6px 24px rgba(0,0,0,0.15);
}
.toast-enter-active, .toast-leave-active { transition: all 0.35s ease; }
.toast-enter-from, .toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}
</style>