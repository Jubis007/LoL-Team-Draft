import { createClient } from '@supabase/supabase-js';

const URL = 'https://zvbjucopcctqrlolfkhf.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2Ymp1Y29wY2N0cXJsb2xma2hmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4MjU4MTEsImV4cCI6MjA5MjQwMTgxMX0.tS3Mlf_-KnKkEETIbfCKfNuHYKqId4SrdXUePLgbrYg';

export const supabase = createClient(URL, API_KEY);