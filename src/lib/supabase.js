import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://kvevfohjxodcsljiuqkc.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2ZXZmb2hqeG9kY3Nsaml1cWtjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NTAwOTAsImV4cCI6MjA5MTAyNjA5MH0.23LgyHzpjqTNppLsfY9CrjNlHTTjtr2ba9EMm_NG3gA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
