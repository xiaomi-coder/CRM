
import { createClient } from '@supabase/supabase-js';

// Environment variables (Hostingga ulanganda ishlaydi)
const supabaseUrl = (process.env as any).SUPABASE_URL || '';
const supabaseAnonKey = (process.env as any).SUPABASE_ANON_KEY || '';

const isConfigured = supabaseUrl !== '' && supabaseAnonKey !== '';

export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

export const db = {
  // Bulutli bazaga ulanishni tekshirish
  isConfigured: () => isConfigured,

  get: async (table: string, centerId: string) => {
    if (!supabase) return null; // Agar ulanmagan bo'lsa null qaytaradi
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .eq('centerId', centerId);
    if (error) throw error;
    return data;
  },

  insert: async (table: string, item: any) => {
    if (!supabase) return item;
    const { data, error } = await supabase
      .from(table)
      .insert(item)
      .select();
    if (error) throw error;
    return data ? data[0] : item;
  },

  update: async (table: string, id: string, updates: any) => {
    if (!supabase) return updates;
    const { data, error } = await supabase
      .from(table)
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data ? data[0] : updates;
  },

  delete: async (table: string, id: string) => {
    if (!supabase) return;
    const { error } = await supabase
      .from(table)
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};
