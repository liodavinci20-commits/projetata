<script setup>
import { onMounted } from 'vue'
import ProductGrid from '../components/ProductGrid.vue'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'

const { products, loading, source, load } = useProducts()
const { add } = useCart()

onMounted(load)
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <h1>Nos fruits frais</h1>
      <p>Choisissez vos fruits, ajoutez-les au panier, puis commandez sur WhatsApp.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <p v-if="source === 'demo'" class="demo-banner">
        🧪 <strong>Mode démonstration</strong> — fruits d'exemple. Configurez Supabase
        (voir le README) pour afficher vos vrais produits.
      </p>

      <ProductGrid :products="products" :loading="loading" @add="add" />
    </div>
  </section>
</template>
