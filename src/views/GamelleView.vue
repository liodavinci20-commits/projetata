<script setup>
import { ref, computed } from 'vue'
import {
  Store, Star, MapPin, Truck, ChevronRight, ChevronLeft, ArrowLeft,
  Plus, Minus, Trash2, ShoppingBasket, ClipboardList, CheckCircle2,
  PartyPopper, QrCode, Check,
  Citrus, Grape, Apple, Banana, Cherry, LeafyGreen, Leaf,
} from 'lucide-vue-next'
import IconWhatsapp from '../components/IconWhatsapp.vue'
import { sellers } from '../data/sellers'
import { gamelleFruits } from '../data/gamelleFruits'
import { useGamelle } from '../composables/useGamelle'
import { formatPrice } from '../utils/format'
import { generateOrderCode, buildGamelleWhatsappUrl } from '../utils/order'

const g = useGamelle()
const iconMap = { Citrus, Grape, Apple, Banana, Cherry, LeafyGreen, Leaf }
const fruitIcon = (name) => iconMap[name] || Citrus

// Étapes du flux
const steps = [
  { key: 'seller', label: 'Vendeur' },
  { key: 'pick', label: 'Choisis' },
  { key: 'compose', label: 'Compose' },
  { key: 'recap', label: 'Récap' },
  { key: 'done', label: 'Validée' },
]
const step = ref('seller')
const stepIndex = computed(() => steps.findIndex((s) => s.key === step.value))

const client = ref({ name: '', phone: '', address: '' })
const orderCode = ref('')

function chooseSeller(s) {
  g.selectSeller(s)
  step.value = 'pick'
}

function validate() {
  orderCode.value = generateOrderCode()
  step.value = 'done'
}

const waUrl = computed(() =>
  buildGamelleWhatsappUrl({
    code: orderCode.value,
    seller: g.seller.value,
    items: g.items.value,
    deliveryFee: g.deliveryFee.value,
    client: client.value,
  }),
)

function sendWhatsapp() {
  window.open(waUrl.value, '_blank')
}

function newOrder() {
  g.reset()
  client.value = { name: '', phone: '', address: '' }
  orderCode.value = ''
  step.value = 'seller'
}
</script>

<template>
  <section class="gamelle">
    <div class="container">
      <header class="gamelle__intro">
        <h1>Compose ta gamelle</h1>
        <p>On s'occupe du reste !</p>
      </header>

      <!-- Stepper -->
      <ol class="stepper">
        <li
          v-for="(s, idx) in steps"
          :key="s.key"
          class="stepper__item"
          :class="{ 'is-active': idx === stepIndex, 'is-done': idx < stepIndex }"
        >
          <span class="stepper__dot">
            <Check v-if="idx < stepIndex" :size="14" />
            <template v-else>{{ idx + 1 }}</template>
          </span>
          <span class="stepper__label">{{ s.label }}</span>
        </li>
      </ol>

      <!-- ÉTAPE 1 — Choix du vendeur -->
      <div v-if="step === 'seller'" class="step">
        <h2 class="step__title">Choisis un vendeur proche</h2>
        <div class="sellers">
          <button
            v-for="s in sellers"
            :key="s.id"
            class="seller-card"
            @click="chooseSeller(s)"
          >
            <div class="seller-card__icon" :style="{ background: s.color }">
              <Store :size="26" />
            </div>
            <div class="seller-card__body">
              <strong>{{ s.name }}</strong>
              <span class="seller-card__zone"><MapPin :size="14" /> {{ s.zone }}, {{ s.city }}</span>
              <span class="seller-card__note">{{ s.note }}</span>
            </div>
            <div class="seller-card__meta">
              <span class="seller-card__rating"><Star :size="14" /> {{ s.rating }}</span>
              <span class="seller-card__fee">Livr. {{ formatPrice(s.deliveryFee) }}</span>
              <ChevronRight :size="20" class="seller-card__chev" />
            </div>
          </button>
        </div>
      </div>

      <!-- ÉTAPE 2 — Choix des fruits -->
      <div v-else-if="step === 'pick'" class="step">
        <button class="back-link" @click="step = 'seller'"><ArrowLeft :size="16" /> Changer de vendeur</button>
        <h2 class="step__title">Choisis tes fruits</h2>
        <p class="step__hint">💡 Astuce : mélange au moins 3 fruits pour plus de saveurs !</p>

        <div class="fruit-grid">
          <button
            v-for="f in gamelleFruits"
            :key="f.id"
            class="fruit-pick"
            :class="{ 'is-selected': g.isInGamelle(f.id) }"
            @click="g.toggleFruit(f)"
          >
            <span class="fruit-pick__check" v-if="g.isInGamelle(f.id)"><Check :size="14" /></span>
            <span class="fruit-pick__media" :style="{ background: f.color }">
              <component :is="fruitIcon(f.icon)" :size="40" :stroke-width="1.4" />
            </span>
            <strong class="fruit-pick__name">{{ f.name }}</strong>
            <span class="fruit-pick__price">{{ formatPrice(f.per100) }} <small>/100g</small></span>
            <span class="fruit-pick__add"><Plus :size="16" /></span>
          </button>
        </div>
      </div>

      <!-- ÉTAPE 3 — Composer (poids) -->
      <div v-else-if="step === 'compose'" class="step">
        <button class="back-link" @click="step = 'pick'"><ArrowLeft :size="16" /> Ajouter des fruits</button>
        <h2 class="step__title">Ma gamelle</h2>
        <p class="step__hint">Ajuste la quantité de chaque fruit.</p>

        <ul class="glist">
          <li v-for="i in g.items.value" :key="i.id" class="grow">
            <span class="grow__media" :style="{ background: i.color }">
              <component :is="fruitIcon(i.icon)" :size="26" :stroke-width="1.5" />
            </span>
            <div class="grow__info">
              <strong>{{ i.name }}</strong>
              <span class="muted">{{ formatPrice(i.per100) }} /100g</span>
            </div>
            <div class="gqty">
              <button class="qty__btn" @click="g.decrement(i.id)"><Minus :size="15" /></button>
              <span class="gqty__val">{{ i.grams }} g</span>
              <button class="qty__btn" @click="g.increment(i.id)"><Plus :size="15" /></button>
            </div>
            <span class="grow__price">{{ formatPrice(g.priceOf(i)) }}</span>
            <button class="line__remove" @click="g.remove(i.id)"><Trash2 :size="16" /></button>
          </li>
        </ul>
      </div>

      <!-- ÉTAPE 4 — Récapitulatif -->
      <div v-else-if="step === 'recap'" class="step">
        <button class="back-link" @click="step = 'compose'"><ArrowLeft :size="16" /> Modifier ma gamelle</button>
        <h2 class="step__title">Récapitulatif</h2>

        <div class="recap-card">
          <div class="recap-card__seller">
            <Store :size="18" /> {{ g.seller.value?.name }} — {{ g.seller.value?.zone }}
          </div>
          <ul class="recap-list">
            <li v-for="i in g.items.value" :key="i.id">
              <span><component :is="fruitIcon(i.icon)" :size="18" /> {{ i.name }}</span>
              <span class="muted">{{ i.grams }} g</span>
              <span>{{ formatPrice(g.priceOf(i)) }}</span>
            </li>
          </ul>
          <div class="recap-tot">
            <div><span>Poids total</span><span>{{ g.totalWeight.value }} g</span></div>
            <div><span>Sous-total fruits</span><span>{{ formatPrice(g.fruitsTotal.value) }}</span></div>
            <div><span>Frais de livraison</span><span>{{ formatPrice(g.deliveryFee.value) }}</span></div>
            <div class="recap-tot__grand"><span>TOTAL</span><span>{{ formatPrice(g.grandTotal.value) }}</span></div>
          </div>
        </div>

        <div class="client-form">
          <h3>Tes informations</h3>
          <label>Nom<input v-model="client.name" type="text" placeholder="Ton nom" /></label>
          <label>Téléphone<input v-model="client.phone" type="tel" placeholder="Ton numéro" /></label>
          <label>Adresse de livraison<input v-model="client.address" type="text" placeholder="Quartier, repère…" /></label>
        </div>

        <p class="delivery-note"><Truck :size="16" /> Livraison demain entre 8h et 12h</p>
      </div>

      <!-- ÉTAPE 5 — Commande validée -->
      <div v-else-if="step === 'done'" class="step step--center">
        <div class="success">
          <div class="success__check"><CheckCircle2 :size="64" /></div>
          <h2>Commande validée <PartyPopper :size="22" /></h2>
          <p v-if="client.name">Merci {{ client.name }} ! Ta commande est bien enregistrée.</p>
          <p v-else>Merci ! Ta commande est bien enregistrée.</p>

          <div class="amount">
            <span>Montant total</span>
            <strong>{{ formatPrice(g.grandTotal.value) }}</strong>
          </div>

          <div class="ordercode">
            <QrCode :size="56" />
            <div>
              <span class="muted">Code de commande</span>
              <strong>{{ orderCode }}</strong>
            </div>
          </div>

          <p class="delivery-note"><Truck :size="16" /> Livraison demain entre 8h et 12h</p>

          <button class="btn-wa btn-wa--lg" @click="sendWhatsapp">
            <IconWhatsapp :size="22" /> Envoyer la commande sur WhatsApp
          </button>
          <p class="muted send-hint">
            Ta commande s'ouvre dans WhatsApp et part chez Mixora, qui la transmet au vendeur.
          </p>
          <button class="btn-link" @click="newOrder">Passer une nouvelle commande</button>
        </div>
      </div>
    </div>

    <!-- Barre d'action fixe (étapes pick / compose / recap) -->
    <div
      v-if="['pick', 'compose', 'recap'].includes(step) && g.count.value"
      class="actionbar"
    >
      <div class="container actionbar__inner">
        <div class="actionbar__sum">
          <span class="muted">{{ g.count.value }} fruit(s) · {{ g.totalWeight.value }} g</span>
          <strong>{{ formatPrice(step === 'recap' ? g.grandTotal.value : g.fruitsTotal.value) }}</strong>
        </div>

        <button v-if="step === 'pick'" class="btn-pink" @click="step = 'compose'">
          <ShoppingBasket :size="18" /> Voir ma gamelle <ChevronRight :size="18" />
        </button>
        <button v-else-if="step === 'compose'" class="btn-pink" @click="step = 'recap'">
          <ClipboardList :size="18" /> Voir le récapitulatif <ChevronRight :size="18" />
        </button>
        <button v-else-if="step === 'recap'" class="btn-green-validate" @click="validate">
          <CheckCircle2 :size="18" /> Valider la commande
        </button>
      </div>
    </div>
  </section>
</template>
