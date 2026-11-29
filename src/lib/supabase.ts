// Supabase client — active only when env vars are set; otherwise the app runs demo-local on src/lib/data.ts.
import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
export const supabaseConfigured = Boolean(url && anon);
export const supabase = supabaseConfigured ? createClient(url, anon) : null;
// R2: chapter/cover images are referenced by URL only (chapter_images.image_url, series.cover_url).
// Uploads go through a signed-URL API route in production — never store image bytes in Postgres.
export const R2_PUBLIC_URL = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || '';
