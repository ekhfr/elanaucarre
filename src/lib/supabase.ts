import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// DEBUG : on affiche les valeurs dans la console du navigateur
console.log("🔍 URL Supabase chargée :", supabaseUrl);
console.log("🔍 Clé Supabase chargée (début) :", supabaseAnonKey?.substring(0, 20));

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("❌ Variables Supabase manquantes ! Vérifiez Vercel Environment Variables.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
