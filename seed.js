require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function seed() {
  console.log('Inserindo referência de teste...');
  const { data: ref, error: refError } = await supabase
    .from('referencias_peliculas')
    .insert([{ marca: 'TESTE', modelo: 'Pelicula 3D Master' }])
    .select()
    .single();

  if (refError) {
    console.error('Erro ref:', refError);
    return;
  }

  console.log('Inserindo compatibilidade de teste...');
  const { error: compError } = await supabase
    .from('compatibilidades_peliculas')
    .insert([{ 
      referencia_id: ref.id, 
      aparelho_marca: 'Apple', 
      aparelho_modelo: 'iPhone 15 Pro Max',
      fonte_sugestao: 'Sistema'
    }]);

  if (compError) {
    console.error('Erro comp:', compError);
  } else {
    console.log('Sucesso! Banco alimentado para teste.');
  }
}

seed();
