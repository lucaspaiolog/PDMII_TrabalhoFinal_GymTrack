import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://roxszyooergilibrasjz.supabase.co';
const supabaseAnonKey = 'sb_publishable_KDHcwbrn28xpGk8JmnLNvA_85grgubc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);