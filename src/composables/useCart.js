import { ref, computed } from 'vue'

// État du panier partagé dans toute l'application (singleton au niveau du module).
const items = ref([])

export function useCart() {
  function add(product) {
    const existing = items.value.find((i) => i.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit,
        quantity: 1,
      })
    }
  }

  function increment(id) {
    const item = items.value.find((i) => i.id === id)
    if (item) item.quantity++
  }

  function decrement(id) {
    const item = items.value.find((i) => i.id === id)
    if (!item) return
    item.quantity--
    if (item.quantity <= 0) remove(id)
  }

  function remove(id) {
    items.value = items.value.filter((i) => i.id !== id)
  }

  function clear() {
    items.value = []
  }

  // Montant total de la commande.
  const total = computed(() =>
    items.value.reduce((sum, i) => sum + i.price * i.quantity, 0),
  )

  // Nombre total d'articles (pour le badge du panier).
  const count = computed(() =>
    items.value.reduce((sum, i) => sum + i.quantity, 0),
  )

  return { items, add, increment, decrement, remove, clear, total, count }
}
