<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Leaf,
  Truck,
  Sparkles,
  Heart,
  ShoppingBasket,
  ArrowRight,
  Plus,
} from 'lucide-vue-next'
import IconWhatsapp from '../components/IconWhatsapp.vue'
import ProductCard from '../components/ProductCard.vue'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import { useUi } from '../composables/useUi'
import { config } from '../config'
import { mixes } from '../data/mixes'

const { products, load } = useProducts()
const { add } = useCart()
const { openCart } = useUi()

const featured = computed(() => products.value.slice(0, 4))
const waLink = computed(
  () => `https://wa.me/${config.whatsappNumber.replace(/[^0-9]/g, '')}`,
)

const features = [
  { icon: Leaf, title: 'Fraîcheur garantie', text: 'Des fruits cueillis et sélectionnés chaque jour au marché.' },
  { icon: Truck, title: 'Livraison partout', text: 'Où que vous soyez, on vous livre. La distance n’est plus un problème.' },
  { icon: IconWhatsapp, title: 'Commande facile', text: 'Choisissez, ajoutez au panier et finalisez en un clic sur WhatsApp.' },
  { icon: Sparkles, title: 'Mélanges sur-mesure', text: 'Des paniers gourmands composés pour tous les goûts et toutes les envies.' },
]

const mixIcons = { Sparkles, Heart, Leaf }

function addMix(mix) {
  add({ id: mix.id, name: mix.name, price: mix.price, unit: mix.unit })
  openCart()
}

onMounted(load)
</script>

<template>
  <!-- Hero -->
  <section class="hero">
    <div class="hero__inner container">
      <div class="hero__detail">
        <span class="hero__eyebrow">Bienvenue chez {{ config.storeName }}</span>
        <h1>Des fruits frais,<br />livrés où que vous soyez</h1>
        <p>
          {{ config.storeName }} rapproche les meilleurs fruits du marché de votre table.
          Commandez en quelques clics et recevez votre commande, peu importe la distance.
        </p>
        <div class="hero__actions">
          <RouterLink to="/fruits" class="btn-orange">
            Découvrir nos fruits <ArrowRight :size="18" />
          </RouterLink>
          <a :href="waLink" target="_blank" rel="noopener" class="btn-dark">
            <IconWhatsapp :size="18" /> Nous écrire
          </a>
        </div>
      </div>
      <img src="/images/mixora-logo.jpg" alt="Logo Mixora" class="hero__img" />
    </div>
  </section>

  <!-- Ce que nous faisons -->
  <section class="section">
    <div class="container">
      <h2 class="section__heading">Ce que nous faisons</h2>
      <p class="section__subtitle">
        Une vente de fruits pensée pour vous simplifier la vie — du verger jusqu'à votre porte.
      </p>
      <div class="features">
        <div v-for="f in features" :key="f.title" class="feature-card">
          <div class="icon-circle">
            <component :is="f.icon" :size="28" />
          </div>
          <h3>{{ f.title }}</h3>
          <p>{{ f.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Nos mélanges -->
  <section class="section section--alt">
    <div class="container">
      <h2 class="section__heading">Nos mélanges de fruits</h2>
      <p class="section__subtitle">
        Des paniers composés avec soin pour varier les plaisirs. Ajoutez-les au panier en un clic.
      </p>
      <div class="mixes">
        <article v-for="mix in mixes" :key="mix.id" class="mix-card">
          <div class="mix-card__head" :style="{ background: mix.color }">
            <component :is="mixIcons[mix.icon] || ShoppingBasket" :size="34" />
          </div>
          <div class="mix-card__body">
            <h3>{{ mix.name }}</h3>
            <p class="mix-card__desc">{{ mix.description }}</p>
            <ul class="mix-card__items">
              <li v-for="it in mix.items" :key="it">{{ it }}</li>
            </ul>
            <div class="mix-card__foot">
              <span class="mix-card__price">{{ new Intl.NumberFormat('fr-FR').format(mix.price) }} {{ config.currency === 'XAF' ? 'FCFA' : config.currency }}</span>
              <button class="btn-add" @click="addMix(mix)">
                <Plus :size="16" /> Ajouter
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- Aperçu fruits -->
  <section class="section">
    <div class="container">
      <h2 class="section__heading">Les plus demandés</h2>
      <p class="section__subtitle">Un aperçu de notre sélection du moment.</p>
      <div class="grid">
        <ProductCard v-for="p in featured" :key="p.id" :product="p" @add="add(p)" />
      </div>
      <div class="center-cta">
        <RouterLink to="/fruits" class="btn-dark">
          Voir tout le catalogue <ArrowRight :size="18" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Bannière -->
  <section class="tasty">
    <h2>Très bons fruits</h2>
  </section>

  <!-- CTA -->
  <section class="cta">
    <div class="container cta__inner">
      <h2>Prêt à vous régaler ?</h2>
      <p>Passez commande maintenant, on s'occupe du reste.</p>
      <RouterLink to="/fruits" class="btn-orange">Commander des fruits <ArrowRight :size="18" /></RouterLink>
    </div>
  </section>
</template>
