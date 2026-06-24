import { config } from '../config'
import { formatPrice } from './format'

// Génère une référence de commande type MXR-AAMMJJ-12345
export function generateOrderCode() {
  const d = new Date()
  const stamp =
    String(d.getFullYear()).slice(2) +
    String(d.getMonth() + 1).padStart(2, '0') +
    String(d.getDate()).padStart(2, '0')
  const rand = String(Math.floor(10000 + Math.random() * 90000))
  return `MXR-${stamp}-${rand}`
}

function priceOf(item) {
  return Math.round((item.per100 * item.grams) / 100)
}

// Construit le message de commande envoyé à Mixora sur WhatsApp.
export function buildGamelleMessage({ code, seller, items, deliveryFee, client }) {
  const lines = []
  lines.push('🥗 *Nouvelle commande Mixora*')
  lines.push(`Réf : ${code}`)
  lines.push('')
  if (seller) lines.push(`👩‍🌾 Vendeur : ${seller.name} (${seller.zone})`)
  lines.push('')
  lines.push('*Ma gamelle :*')
  items.forEach((i) => {
    lines.push(`• ${i.name} — ${i.grams} g — ${formatPrice(priceOf(i))}`)
  })

  const totalWeight = items.reduce((s, i) => s + i.grams, 0)
  const fruitsTotal = items.reduce((s, i) => s + priceOf(i), 0)
  const grandTotal = fruitsTotal + (deliveryFee || 0)

  lines.push('')
  lines.push(`Poids total : ${totalWeight} g`)
  lines.push(`Sous-total fruits : ${formatPrice(fruitsTotal)}`)
  lines.push(`Frais de livraison : ${formatPrice(deliveryFee || 0)}`)
  lines.push(`*TOTAL : ${formatPrice(grandTotal)}*`)

  if (client && (client.name || client.phone || client.address)) {
    lines.push('')
    lines.push('*Client :*')
    if (client.name) lines.push(`Nom : ${client.name}`)
    if (client.phone) lines.push(`Téléphone : ${client.phone}`)
    if (client.address) lines.push(`Adresse : ${client.address}`)
  }

  return lines.join('\n')
}

export function buildGamelleWhatsappUrl(payload) {
  const phone = config.whatsappNumber.replace(/[^0-9]/g, '')
  const text = encodeURIComponent(buildGamelleMessage(payload))
  return `https://wa.me/${phone}?text=${text}`
}
