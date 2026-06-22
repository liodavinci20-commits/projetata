<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
})
defineEmits(['add'])
</script>

<template>
  <div v-if="loading" class="state">🍃 Chargement des fruits…</div>

  <div v-else-if="!products.length" class="state">
    Aucun fruit disponible pour le moment.
  </div>

  <div v-else class="grid">
    <ProductCard
      v-for="p in products"
      :key="p.id"
      :product="p"
      @add="$emit('add', p)"
    />
  </div>
</template>
