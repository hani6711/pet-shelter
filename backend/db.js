// One shared Supabase client. The keys come from .env, never from the code.
const { createClient } = require('@supabase/supabase-js');

const { SUPABASE_URL, SUPABASE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_KEY. See .env.example');
}

module.exports = createClient(SUPABASE_URL, SUPABASE_KEY);
