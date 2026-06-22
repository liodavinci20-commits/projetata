import { config } from '../config'
import { formatPrice } from './format'

// Construit le texte du message envoyé à la vendeuse.
export function buildOrderMessage(items, total) {
  const intro = `Bonjour ${config.storeName} 👋\nJe souhaite passer commande :\n`

  const lines = items
    .map(
      (i) =>
        `• ${i.quantity} × ${i.name} (${formatPrice(i.price)} ${i.unit}) = ${formatPrice(
          i.price * i.quantity,
        )}`,
    )
    .join('\n')

  const outro = `\n\n*TOTAL : ${formatPrice(total)}*\n\nMerci beaucoup ! 🙏`

  return `${intro}\n${lines}${outro}`
}

// Construit l'URL wa.me qui ouvre WhatsApp avec le message pré-rempli.
export function buildWhatsappUrl(items, total) {
  const phone = config.whatsappNumber.replace(/[^0-9]/g, '')
  const text = encodeURIComponent(buildOrderMessage(items, total))
  return `https://wa.me/${phone}?text=${text}`
}
