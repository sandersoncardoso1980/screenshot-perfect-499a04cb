import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
export const getMarketplace = createServerFn({method:'GET'}).handler(async()=>{
 const key=process.env['SUPABASE_PUBLISHABLE_KEY']!;
 const client=createClient<Database>(process.env['SUPABASE_URL']!,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(key.startsWith('sb_')&&h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const [providers,categories]=await Promise.all([client.from('provider_profiles').select('*,service_categories(name,slug),reviews(rating)').order('created_at').limit(200),client.from('service_categories').select('*').order('name')]);
 if(providers.error)throw new Error('Não foi possível carregar os profissionais.'); if(categories.error)throw new Error('Não foi possível carregar as categorias.');
 return {providers:providers.data,categories:categories.data};
});
