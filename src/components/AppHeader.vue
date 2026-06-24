<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ShoppingCart, Menu, X } from 'lucide-vue-next'
import { config } from '../config'
import { useCart } from '../composables/useCart'
import { useUi } from '../composables/useUi'

const { count } = useCart()
const { openCart } = useUi()
const menuOpen = ref(false)
</script>

<template>
  <header class="header">
    <div class="header__inner container">
      <RouterLink to="/" class="brand" @click="menuOpen = false">
        <img src="/images/mixora-header.png" :alt="config.storeName" class="brand__logo" />
      </RouterLink>

      <nav class="nav">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink to="/composer">Compose ta gamelle</RouterLink>
        <RouterLink to="/fruits">Nos fruits</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </nav>

      <div class="header__actions">
        <button class="cart-btn" @click="openCart" aria-label="Ouvrir le panier">
          <ShoppingCart :size="18" />
          <span class="cart-btn__label">Panier</span>
          <span v-if="count" class="cart-btn__badge">{{ count }}</span>
        </button>
        <button
          class="menu-toggle"
          @click="menuOpen = !menuOpen"
          aria-label="Menu"
          :aria-expanded="menuOpen"
        >
          <component :is="menuOpen ? X : Menu" :size="26" />
        </button>
      </div>
    </div>

    <transition name="fade">
      <nav v-if="menuOpen" class="nav-mobile">
        <RouterLink to="/" @click="menuOpen = false">Accueil</RouterLink>
        <RouterLink to="/composer" @click="menuOpen = false">Compose ta gamelle</RouterLink>
        <RouterLink to="/fruits" @click="menuOpen = false">Nos fruits</RouterLink>
        <RouterLink to="/contact" @click="menuOpen = false">Contact</RouterLink>
      </nav>
    </transition>
  </header>
</template>
