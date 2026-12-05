import { createClient } from '@supabase/supabase-js'

// On récupère l'URL brute, puis on la nettoie :
// - on retire les espaces parasites
// - on retire un éventuel "/rest/v1" en trop
// - on retire les slashs finaux
const rawUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim()
const supabaseUrl = rawUrl
  .replace(/\/rest\/v1\/?$/i, '')   // enlève /rest/v1 éventuel
  .replace(/\/+$/, '')              // enlève les slashs finaux
  .trim()

const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim()

console.log('🔍 URL Supabase nettoyée :', supabaseUrl)
console.log('🔍 Clé Supabase (début) :', supabaseAnonKey.substring(0, 20))

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('❌ Variables Supabase manquantes ! Vérifiez Vercel.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

