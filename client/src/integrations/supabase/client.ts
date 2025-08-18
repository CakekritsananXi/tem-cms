import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase credentials are not loaded. Please ensure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are in the .env file and rebuild the application.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);