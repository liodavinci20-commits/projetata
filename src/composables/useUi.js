import { ref } from 'vue'

// État d'interface partagé (ouverture du panier) — accessible depuis n'importe quel composant.
const cartOpen = ref(false)

export function useUi() {
  const openCart = () => {
    cartOpen.value = true
  }
  const closeCart = () => {
    cartOpen.value = false
  }
  return { cartOpen, openCart, closeCart }
}
