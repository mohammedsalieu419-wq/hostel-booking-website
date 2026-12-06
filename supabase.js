import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://ecdhckrdjjwwaaviclsw.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_yJu8PnW5e9y02ODxXHLUxg_oBtk4zEE';

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

export { supabase };