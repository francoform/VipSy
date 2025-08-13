import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// App configuration
export const appConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'VipSy',
  description: process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'Modern glassmorphism desktop application',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  supabase: {
    url: supabaseUrl,
    anonKey: supabaseAnonKey,
  },
};

export default supabase;