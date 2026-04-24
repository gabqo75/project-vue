<template>
  <div class="gourmet-item" :class="{ 'gourmet-item--highlight': plat.quantite > 2 }">

    <div id="victuaille" class="gourmet-badges">
      <slot name="victuaille"></slot>
    </div>

    <div class="gourmet-info">
      <h3 class="gourmet-nom">{{ plat.nom }}</h3>
      <p class="gourmet-prix-unit">{{ plat.prix.toFixed(2) }} € / unité</p>
    </div>

    <div class="gourmet-controls">
      <button class="btn-qty btn-minus" @click="$emit('diminuer', plat)" :disabled="plat.quantite <= 0">−</button>
      <span class="gourmet-qty">{{ plat.quantite }}</span>
      <button class="btn-qty btn-plus" @click="$emit('festoyons', plat)">+</button>
    </div>

    <div class="gourmet-subtotal">
      {{ (plat.prix * plat.quantite).toFixed(2) }} €
    </div>

    <button class="btn-supprimer" @click="$emit('supprimer', plat)">✕</button>

  </div>
</template>

<script setup>
defineProps({
  plat: {
    type: Object,
    required: true
  }
})

defineEmits(['festoyons', 'diminuer', 'supprimer'])
</script>

<style scoped>
.gourmet-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.2rem;
  border-radius: 12px;
  background: #fff;
  border: 1px solid #e8e0d5;
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
  position: relative;
}
.gourmet-item:hover {
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
  border-color: #c8a96e;
}
.gourmet-item--highlight {
  border-color: #c8a96e;
  background: #fffdf7;
}
#victuaille {
  position: absolute;
  top: -10px;
  left: 12px;
  display: flex;
  gap: 4px;
}
.gourmet-info { flex: 1; }
.gourmet-nom {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: #2c2c2c;
}
.gourmet-prix-unit {
  margin: 2px 0 0;
  font-size: 0.82rem;
  color: #888;
}
.gourmet-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.btn-qty {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid #c8a96e;
  background: transparent;
  color: #c8a96e;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s ease, color 0.15s ease;
}
.btn-qty:hover:not(:disabled) {
  background: #c8a96e;
  color: #fff;
}
.btn-qty:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
.gourmet-qty {
  min-width: 28px;
  text-align: center;
  font-weight: 700;
  font-size: 1rem;
  color: #2c2c2c;
}
.gourmet-subtotal {
  min-width: 70px;
  text-align: right;
  font-weight: 700;
  color: #c8a96e;
  font-size: 1rem;
}
.btn-supprimer {
  background: none;
  border: none;
  color: #ccc;
  font-size: 1rem;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
  transition: color 0.15s ease, background 0.15s ease;
}
.btn-supprimer:hover {
  color: #e05252;
  background: #fde8e8;
}
</style>