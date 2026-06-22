import { config } from '../config'

// Formate un montant en devise locale, sans décimales (le FCFA n'en a pas).
// Ex : 1500 -> "1 500 FCFA"
export function formatPrice(amount) {
  try {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: config.currency,
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    // Repli si la devise n'est pas reconnue par le navigateur.
    return `${new Intl.NumberFormat('fr-FR').format(amount)} ${config.currency}`
  }
}
