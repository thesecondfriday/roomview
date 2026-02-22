/**
 * Supabase client for server-side use only.
 *
 * Set these environment variables:
 *   SUPABASE_URL     — your Supabase project URL
 *   SUPABASE_ANON_KEY — your Supabase anon/public key
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.SUPABASE_URL || "";
const supabaseKey = import.meta.env.SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseKey);
