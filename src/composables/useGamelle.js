import { ref, computed } from 'vue'

// Pas d'ajustement du poids (en grammes)
export const GRAMS_STEP = 50
const DEFAULT_GRAMS = 100

// État partagé de la gamelle en cours de composition (singleton).
const seller = ref(null)
// items : { id, name, per100, icon, color, grams }
const items = ref([])

function priceOf(item) {
  return Math.round((item.per100 * item.grams) / 100)
}

export function useGamelle() {
  function selectSeller(s) {
    seller.value = s
  }

  function isInGamelle(id) {
    return items.value.some((i) => i.id === id)
  }

  function addFruit(fruit) {
    if (isInGamelle(fruit.id)) return
    items.value.push({ ...fruit, grams: DEFAULT_GRAMS })
  }

  function toggleFruit(fruit) {
    if (isInGamelle(fruit.id)) remove(fruit.id)
    else addFruit(fruit)
  }

  function setGrams(id, grams) {
    const item = items.value.find((i) => i.id === id)
    if (!item) return
    item.grams = Math.max(0, grams)
    if (item.grams === 0) remove(id)
  }

  function increment(id) {
    const item = items.value.find((i) => i.id === id)
    if (item) item.grams += GRAMS_STEP
  }

  function decrement(id) {
    const item = items.value.find((i) => i.id === id)
    if (!item) return
    item.grams -= GRAMS_STEP
    if (item.grams <= 0) remove(id)
  }

  function remove(id) {
    items.value = items.value.filter((i) => i.id !== id)
  }

  function reset() {
    seller.value = null
    items.value = []
  }

  const totalWeight = computed(() =>
    items.value.reduce((sum, i) => sum + i.grams, 0),
  )
  const fruitsTotal = computed(() =>
    items.value.reduce((sum, i) => sum + priceOf(i), 0),
  )
  const deliveryFee = computed(() => (seller.value ? seller.value.deliveryFee : 0))
  const grandTotal = computed(() => fruitsTotal.value + deliveryFee.value)
  const count = computed(() => items.value.length)

  return {
    seller,
    items,
    selectSeller,
    isInGamelle,
    addFruit,
    toggleFruit,
    setGrams,
    increment,
    decrement,
    remove,
    reset,
    priceOf,
    totalWeight,
    fruitsTotal,
    deliveryFee,
    grandTotal,
    count,
  }
}
