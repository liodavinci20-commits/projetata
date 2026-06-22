<script setup>
import { Plus, Minus, Trash2, X, ShoppingCart } from 'lucide-vue-next'
import IconWhatsapp from './IconWhatsapp.vue'
import { useCart } from '../composables/useCart'
import { useUi } from '../composables/useUi'
import { formatPrice } from '../utils/format'
import { buildWhatsappUrl } from '../utils/whatsapp'

const { cartOpen, closeCart } = useUi()
const { items, total, increment, decrement, remove, clear } = useCart()

function order() {
  if (!items.value.length) return
  const url = buildWhatsappUrl(items.value, total.value)
  window.open(url, '_blank')
}
</script>

<template>
  <transition name="fade">
    <div v-if="cartOpen" class="overlay" @click.self="closeCart">
      <transition name="slide">
        <aside v-if="cartOpen" class="drawer" role="dialog" aria-label="Panier">
          <header class="drawer__head">
            <h2>Mon panier</h2>
            <button class="icon-btn" @click="closeCart" aria-label="Fermer">
              <X :size="22" />
            </button>
          </header>

          <div v-if="!items.length" class="drawer__empty">
            <ShoppingCart :size="56" :stroke-width="1.3" class="drawer__empty-icon" />
            <p>Votre panier est vide.</p>
            <p class="muted">Ajoutez des fruits pour passer commande.</p>
          </div>

          <ul v-else class="drawer__items">
            <li v-for="i in items" :key="i.id" class="line">
              <div class="line__info">
                <strong>{{ i.name }}</strong>
                <span class="muted">{{ formatPrice(i.price) }} {{ i.unit }}</span>
              </div>

              <div class="qty">
                <button class="qty__btn" @click="decrement(i.id)" aria-label="Moins">
                  <Minus :size="15" />
                </button>
                <span class="qty__value">{{ i.quantity }}</span>
                <button class="qty__btn" @click="increment(i.id)" aria-label="Plus">
                  <Plus :size="15" />
                </button>
              </div>

              <div class="line__end">
                <span class="line__total">{{ formatPrice(i.price * i.quantity) }}</span>
                <button class="line__remove" @click="remove(i.id)" aria-label="Retirer">
                  <Trash2 :size="16" />
                </button>
              </div>
            </li>
          </ul>

          <footer v-if="items.length" class="drawer__foot">
            <div class="total-row">
              <span>Total</span>
              <strong>{{ formatPrice(total) }}</strong>
            </div>
            <button class="btn-wa" @click="order">
              <IconWhatsapp :size="22" /> Commander sur WhatsApp
            </button>
            <button class="btn-link" @click="clear">Vider le panier</button>
          </footer>
        </aside>
      </transition>
    </div>
  </transition>
</template>
