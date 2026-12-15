import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Sesión del panel editorial almacenada en sessionStorage:
// se elimina automáticamente al cerrar la pestaña o el navegador (protección en equipos compartidos).
const browserSessionStorage =
  typeof window !== 'undefined' ? window.sessionStorage : undefined;

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        storage: browserSessionStorage,
        storageKey: 'codoc-admin-auth',
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;
