import { supabase } from '@/lib/supabaseClient';

export default async function Home() {
  // Test query (server-side)
  const { data: assets, error } = await supabase.from('assets').select('*').limit(1);
  
  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <div>
      <h1>Asset Manager</h1>
      <pre>Data from Supabase: {JSON.stringify(assets, null, 2)}</pre>
    </div>
  );
}