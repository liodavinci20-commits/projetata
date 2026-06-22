// ═══════════════════════════════════════════════════════════════
//  ⚙️  CONFIGURATION DE LA BOUTIQUE
//  C'est ICI qu'on personnalise le site. Modifie les valeurs ci-dessous.
// ═══════════════════════════════════════════════════════════════

export const config = {
  // Nom de la boutique, affiché en haut du site
  storeName: import.meta.env.VITE_STORE_NAME || 'Mixora',

  // Petite phrase d'accroche sous le nom
  tagline: 'Ton mélange, ta saveur, ton bien-être',

  // ☎️  Numéro WhatsApp de la vendeuse.
  //     Format INTERNATIONAL, sans le "+", sans espaces.
  //     Exemple Cameroun : 2376XXXXXXXX   (237 = indicatif + numéro)
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '237699598514',

  // 💰  Devise. XAF = Franc CFA (Afrique centrale).
  //     Autres exemples : 'XOF' (CFA Ouest), 'EUR', 'USD'.
  currency: import.meta.env.VITE_CURRENCY || 'XAF',
}
