import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Rota protegida para o ERP Master subir/sincronizar suas películas para a Nuvem
export async function POST(request) {
  try {
    const authHeader = request.headers.get('authorization');
    const masterToken = process.env.ERP_MASTER_TOKEN;

    // 1. Verificar se quem está chamando é o ERP Master
    if (!masterToken || authHeader !== `Bearer ${masterToken}`) {
      return NextResponse.json({ error: 'Não autorizado. Apenas o ERP Master pode enviar dados.' }, { status: 401 });
    }

    const body = await request.json();
    const { referencias, compatibilidades } = body;

    // 2. Inserir/Atualizar Referências
    if (referencias && referencias.length > 0) {
      const { error: refError } = await supabaseAdmin
        .from('referencias_peliculas')
        .upsert(referencias, { onConflict: 'marca,modelo' });
      
      if (refError) throw refError;
    }

    // 3. Inserir/Atualizar Compatibilidades
    if (compatibilidades && compatibilidades.length > 0) {
      const { error: compError } = await supabaseAdmin
        .from('compatibilidades_peliculas')
        .upsert(compatibilidades, { onConflict: 'referencia_id,aparelho_marca,aparelho_modelo' });
      
      if (compError) throw compError;
    }

    return NextResponse.json({ success: true, message: 'Sincronização concluída com sucesso!' });
  } catch (error) {
    console.error('Erro no /api/sync:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
