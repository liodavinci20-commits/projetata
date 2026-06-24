<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Store,
  ShoppingBasket,
  ClipboardList,
  Truck,
  Leaf,
  Sparkles,
  Heart,
  ArrowRight,
  Plus,
} from 'lucide-vue-next'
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

const howSteps = [
  { n: 1, icon: Store, title: 'Choisis ton vendeur', text: 'Un vendeur de fruits proche de chez toi, dans ton quartier.' },
  { n: 2, icon: ShoppingBasket, title: 'Compose ta gamelle', text: 'Sélectionne tes fruits et ajuste les quantités au poids.' },
  { n: 3, icon: ClipboardList, title: 'Valide ta commande', text: 'Vérifie ton récapitulatif et confirme en un clic.' },
  { n: 4, icon: Truck, title: 'Reçois ta livraison', text: 'Livré demain entre 8h et 12h, où que tu sois.' },
]

const atouts = [
  { icon: Leaf, title: '100% frais', text: 'Fruits de qualité, sélectionnés chaque jour.' },
  { icon: Sparkles, title: 'Sans conservateurs', text: 'Aucun additif — juste des fruits.' },
  { icon: Heart, title: 'Sain & délicieux', text: 'Bon pour ta santé et tes papilles.' },
  { icon: Truck, title: 'Livraison express', text: 'Demain chez toi, sans bouger.' },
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
        <span class="hero__eyebrow">Compose ta gamelle, on s'occupe du reste !</span>
        <h1>Tes fruits préférés,<br />mélangés à ta façon</h1>
        <p>
          {{ config.storeName }} te met en relation avec des vendeurs de fruits
          près de chez toi. Choisis ton vendeur, compose ta gamelle au gramme près,
          et reçois-la dès demain.
        </p>
        <div class="hero__actions">
          <RouterLink to="/composer" class="btn-orange">
            Compose ta gamelle <ArrowRight :size="18" />
          </RouterLink>
          <a href="#howto" class="btn-dark">Comment ça marche</a>
        </div>
      </div>
      <img src="/images/mixora-logo.jpg" alt="Logo Mixora" class="hero__img" />
    </div>
  </section>

  <!-- Comment ça marche -->
  <section id="howto" class="section">
    <div class="container">
      <h2 class="section__heading">Comment ça marche ?</h2>
      <p class="section__subtitle">
        Commander ta gamelle de fruits frais n'a jamais été aussi simple — en 4 étapes.
      </p>
      <div class="features">
        <div v-for="s in howSteps" :key="s.n" class="feature-card">
          <span class="step-num">{{ s.n }}</span>
          <div class="icon-circle">
            <component :is="s.icon" :size="28" />
          </div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </div>
      </div>
      <div class="center-cta">
        <RouterLink to="/composer" class="btn-orange">
          Commencer ma gamelle <ArrowRight :size="18" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Atouts -->
  <section class="section section--alt">
    <div class="container">
      <h2 class="section__heading">Pourquoi Mixora ?</h2>
      <p class="section__subtitle">Des fruits sains, livrés vite, au meilleur de leur fraîcheur.</p>
      <div class="features">
        <div v-for="a in atouts" :key="a.title" class="feature-card">
          <div class="icon-circle">
            <component :is="a.icon" :size="28" />
          </div>
          <h3>{{ a.title }}</h3>
          <p>{{ a.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Mélanges prêts -->
  <section class="section">
    <div class="container">
      <h2 class="section__heading">Nos gamelles toutes prêtes</h2>
      <p class="section__subtitle">
        Pas le temps de composer ? Choisis un de nos mélanges déjà préparés.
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
  <section class="section section--alt">
    <div class="container">
      <h2 class="section__heading">Les fruits du moment</h2>
      <p class="section__subtitle">Un aperçu de ce que tu peux mettre dans ta gamelle.</p>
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
      <h2>Prêt à te régaler ?</h2>
      <p>Compose ta gamelle maintenant, on s'occupe du reste.</p>
      <RouterLink to="/composer" class="btn-orange">Compose ta gamelle <ArrowRight :size="18" /></RouterLink>
    </div>
  </section>
</template>
