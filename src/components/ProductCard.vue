<script setup>
import { computed } from 'vue'
import { Plus, Citrus, Grape, Apple, Banana, LeafyGreen, Leaf, Cherry } from 'lucide-vue-next'
import { formatPrice } from '../utils/format'

const props = defineProps({
  product: { type: Object, required: true },
})
defineEmits(['add'])

const iconMap = { Citrus, Grape, Apple, Banana, LeafyGreen, Leaf, Cherry }
const FruitIcon = computed(() => iconMap[props.product.icon] || Citrus)
</script>

<template>
  <article class="card">
    <div class="card__media" :style="{ background: product.color || '#f7f7f7' }">
      <img
        v-if="product.image"
        :src="product.image"
        :alt="product.name"
        class="card__img"
        :class="{ 'card__img--contain': product.contain }"
        loading="lazy"
      />
      <component v-else :is="FruitIcon" :size="70" :stroke-width="1.4" class="card__icon" />
    </div>

    <div class="card__body">
      <h3 class="card__name">{{ product.name }}</h3>
      <p v-if="product.description" class="card__desc">{{ product.description }}</p>

      <span class="card__price">
        {{ formatPrice(product.price) }}
        <small>{{ product.unit }}</small>
      </span>

      <button class="btn-add" @click="$emit('add')">
        <Plus :size="16" /> Ajouter au panier
      </button>
    </div>
  </article>
</template>
