import { createClient } from '@supabase/supabase-js';

/* --------------------------- Environment Setup --------------------------- */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('❌ Missing Supabase environment variables');
}

/* ------------------------------ Supabase Init ----------------------------- */

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/* ------------------------------- Data Types ------------------------------- */
// These match your DB tables. Easy to reuse across components.

/** User profile stored in `profiles` table */
export interface Profile {
  id: string;
  username: string;
  role: 'user' | 'admin';
  created_at: string;
}

/** Task object from `tasks` table */
export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  created_by: string;   // user id
  created_at: string;
  updated_at: string;
}
