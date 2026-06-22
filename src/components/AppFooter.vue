<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Phone,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Send,
  Leaf,
} from 'lucide-vue-next'
import IconWhatsapp from './IconWhatsapp.vue'
import { config } from '../config'

const waLink = computed(
  () => `https://wa.me/${config.whatsappNumber.replace(/[^0-9]/g, '')}`,
)

const email = ref('')
function subscribe() {
  const text = encodeURIComponent(
    `Bonjour ${config.storeName}, je souhaite recevoir vos nouveautés. Mon email : ${email.value}`,
  )
  window.open(`${waLink.value}?text=${text}`, '_blank')
  email.value = ''
}
</script>

<template>
  <footer class="footer">
    <div class="footer__grid container">
      <!-- À propos -->
      <div class="footer__col">
        <div class="footer__brand">
          <Leaf :size="22" />
          <span>{{ config.storeName }}</span>
        </div>
        <p class="footer__about">
          Des fruits frais et des paniers gourmands, livrés où que vous soyez.
          Commandez en ligne, on finalise ensemble sur WhatsApp.
        </p>
        <div class="footer__socials">
          <a href="#" aria-label="Facebook"><Facebook :size="18" /></a>
          <a href="#" aria-label="Instagram"><Instagram :size="18" /></a>
          <a href="#" aria-label="Twitter"><Twitter :size="18" /></a>
          <a :href="waLink" target="_blank" rel="noopener" aria-label="WhatsApp">
            <IconWhatsapp :size="18" />
          </a>
        </div>
      </div>

      <!-- Navigation -->
      <div class="footer__col">
        <h4>Navigation</h4>
        <ul class="footer__links">
          <li><RouterLink to="/">Accueil</RouterLink></li>
          <li><RouterLink to="/fruits">Nos fruits</RouterLink></li>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </div>

      <!-- Contact -->
      <div class="footer__col">
        <h4>Contact</h4>
        <ul class="footer__contact">
          <li>
            <IconWhatsapp :size="16" />
            <a :href="waLink" target="_blank" rel="noopener">Commander sur WhatsApp</a>
          </li>
          <li><Phone :size="16" /> +{{ config.whatsappNumber }}</li>
          <li><MapPin :size="16" /> Livraison dans toutes les zones</li>
          <li><Clock :size="16" /> Lun – Sam · 8h à 19h</li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div class="footer__col">
        <h4>Restez informé</h4>
        <p class="footer__about">Recevez nos arrivages et promotions.</p>
        <form class="newsletter" @submit.prevent="subscribe">
          <input v-model="email" type="email" placeholder="Votre email" required />
          <button type="submit" aria-label="S'abonner"><Send :size="18" /></button>
        </form>
      </div>
    </div>

    <div class="footer__bottom">
      <p>© {{ new Date().getFullYear() }} {{ config.storeName }} — Tous droits réservés.</p>
    </div>
  </footer>
</template>
