import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * Singleton Supabase client for use in both server and client components.
 * Returns `null` if environment variables are not configured.
 *
 * NOTE: We use the untyped client here and apply type transformations
 * manually in supabase-db.ts for maximum flexibility with Supabase's
 * strict generics. The Database type in types/supabase.ts serves as
 * documentation and for Insert/Update type helpers.
 */
export function getSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  return createClient(supabaseUrl, supabaseAnonKey);
}

/** Quick check to see if Supabase is configured */
export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}
