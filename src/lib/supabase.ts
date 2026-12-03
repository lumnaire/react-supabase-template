// lib/supabase.ts — ONE shared Supabase client for the whole app.
import { createClient } from "@supabase/supabase-js"; // official Supabase SDK

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL; // read from .env
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY; // public "anon" key (safe for browser)

// Friendly warning if .env is missing, instead of a confusing crash
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase keys missing: copy .env.example to .env and fill them in.");
}

// Export the client; import it anywhere with: import { supabase } from "@/lib/supabase"
export const supabase = createClient(
  supabaseUrl ?? "https://placeholder.supabase.co",
  supabaseAnonKey ?? "placeholder-key",
);
