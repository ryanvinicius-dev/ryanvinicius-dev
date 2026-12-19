import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bidxbthixkgbeamyrllj.supabase.co';
const supabaseKey = 'sb_publishable_kw8hOEJQc0cnpQ59rRyIiA_6S-mMjEo';

export const supabase = createClient(supabaseUrl, supabaseKey);