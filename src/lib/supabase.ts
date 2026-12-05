import { createClient } from '@supabase/supabase-js'

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim()
  .replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '')

const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim()

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('❌ Variables Supabase manquantes !')
}

// Client standard (pour le formulaire public)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Client Auth (pour le dashboard admin)
export const supabaseAuth = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})