<script setup>
import { ref, computed } from 'vue'
import { Phone, MapPin, Clock, Send } from 'lucide-vue-next'
import IconWhatsapp from '../components/IconWhatsapp.vue'
import { config } from '../config'

const waBase = computed(
  () => `https://wa.me/${config.whatsappNumber.replace(/[^0-9]/g, '')}`,
)

const form = ref({ name: '', phone: '', message: '' })

function sendWhatsapp() {
  const parts = [
    `Bonjour ${config.storeName} 👋`,
    form.value.name ? `Je suis ${form.value.name}.` : '',
    form.value.phone ? `Mon numéro : ${form.value.phone}.` : '',
    '',
    form.value.message || 'Je souhaite avoir des informations.',
  ].filter(Boolean)

  const text = encodeURIComponent(parts.join('\n'))
  window.open(`${waBase.value}?text=${text}`, '_blank')
}

const infos = [
  { icon: IconWhatsapp, title: 'WhatsApp', text: 'Le moyen le plus rapide de nous joindre et de commander.', link: waBase },
  { icon: Phone, title: 'Téléphone', text: `+${config.whatsappNumber}` },
  { icon: MapPin, title: 'Zone de livraison', text: 'Nous livrons partout — précisez votre quartier dans le message.' },
  { icon: Clock, title: 'Horaires', text: 'Du lundi au samedi, de 8h à 19h.' },
]
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <h1>Contactez-nous</h1>
      <p>Une question, une commande spéciale ou un grand panier ? Écrivez-nous.</p>
    </div>
  </section>

  <section class="section">
    <div class="container contact-layout">
      <!-- Infos -->
      <div class="contact-infos">
        <div v-for="info in infos" :key="info.title" class="contact-card">
          <div class="icon-circle icon-circle--sm">
            <component :is="info.icon" :size="22" />
          </div>
          <div>
            <h3>{{ info.title }}</h3>
            <a v-if="info.link" :href="info.link.value" target="_blank" rel="noopener">{{ info.text }}</a>
            <p v-else>{{ info.text }}</p>
          </div>
        </div>
      </div>

      <!-- Formulaire -->
      <form class="contact-form" @submit.prevent="sendWhatsapp">
        <h2>Envoyez un message</h2>
        <p class="muted">Votre message s'ouvrira directement dans WhatsApp.</p>

        <label>
          Nom
          <input v-model="form.name" type="text" placeholder="Votre nom" />
        </label>
        <label>
          Téléphone
          <input v-model="form.phone" type="tel" placeholder="Votre numéro" />
        </label>
        <label>
          Message
          <textarea v-model="form.message" rows="4" placeholder="Votre demande…"></textarea>
        </label>

        <button type="submit" class="btn-wa">
          <IconWhatsapp :size="20" /> Envoyer sur WhatsApp
        </button>
      </form>
    </div>
  </section>
</template>
