import { ref } from 'vue'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import sampleProducts from '../data/fruits.sample.json'

export function useProducts() {
  const products = ref([])
  const loading = ref(true)
  const error = ref(null)
  // 'supabase' = vrais produits ; 'demo' = données d'exemple locales.
  const source = ref('demo')

  async function load() {
    loading.value = true
    error.value = null

    if (isSupabaseConfigured) {
      const { data, error: err } = await supabase
        .from('products')
        .select('*')
        .eq('available', true)
        .order('name', { ascending: true })

      if (err) {
        // En cas de souci réseau/config, on retombe sur la démo plutôt que page blanche.
        error.value = err.message
        products.value = sampleProducts
        source.value = 'demo'
      } else {
        products.value = data
        source.value = 'supabase'
      }
    } else {
      products.value = sampleProducts
      source.value = 'demo'
    }

    loading.value = false
  }

  return { products, loading, error, source, load }
}
