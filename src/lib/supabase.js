import { createClient } from '@supabase/supabase-js'

// Les clés viennent du fichier .env (voir .env.example).
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// Vrai uniquement si les deux clés sont renseignées.
// Tant que c'est faux, l'app utilise les fruits de démonstration.
export const isSupabaseConfigured = Boolean(url && key)

export const supabase = isSupabaseConfigured ? createClient(url, key) : null
