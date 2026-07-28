'use client';
import { useEffect, useRef, useState } from 'react';
import { Search, ShieldAlert, LogIn } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

export default function PortalBlindado() {
  const [busca, setBusca] = useState('');
  const [resultados, setResultados] = useState([]);
  const canvasRef = useRef(null);

  // Busca no Supabase
  useEffect(() => {
    async function fetchDados() {
      if (busca.length < 2) {
        setResultados([]);
        return;
      }
      
      // Simulação de busca nas tabelas do Supabase
      const { data, error } = await supabase
        .from('compatibilidades_peliculas')
        .select(`
          aparelho_marca, 
          aparelho_modelo,
          referencias_peliculas!inner(marca, modelo)
        `)
        .ilike('aparelho_modelo', `%${busca}%`)
        .limit(10);
        
      if (!error && data) {
        setResultados(data);
      }
    }
    
    const timeout = setTimeout(fetchDados, 400);
    return () => clearTimeout(timeout);
  }, [busca]);

  // Renderização Anti-Cópia no Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Limpa o canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Fundo
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    if (resultados.length === 0) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '16px Inter, sans-serif';
      ctx.fillText('Nenhum resultado ou digite para buscar...', 20, 40);
      return;
    }

    // Desenha os resultados
    let y = 40;
    resultados.forEach((res) => {
      const aparelho = `${res.aparelho_marca} ${res.aparelho_modelo}`;
      const ref = `Ref: ${res.referencias_peliculas.marca} ${res.referencias_peliculas.modelo}`;
      
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText(aparelho, 20, y);
      
      ctx.fillStyle = '#10b981';
      ctx.font = '14px Inter, sans-serif';
      ctx.fillText(`👉 Usa a ${ref}`, 20, y + 22);
      
      // Linha divisória
      ctx.beginPath();
      ctx.moveTo(20, y + 35);
      ctx.lineTo(canvas.width - 20, y + 35);
      ctx.strokeStyle = '#e2e8f0';
      ctx.stroke();
      
      y += 60;
    });

    // Marca d'água anti-cópia
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 6);
    ctx.font = 'bold 40px Inter, sans-serif';
    ctx.fillStyle = 'rgba(226, 232, 240, 0.3)'; // Bem fraquinho
    ctx.textAlign = 'center';
    ctx.fillText('CONFIDENCIAL', 0, -25);
    ctx.fillText('USO EXCLUSIVO LOJISTAS', 0, 25);
    ctx.restore();

  }, [resultados]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 font-sans">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
              <Search className="text-indigo-600" />
              Portal do Técnico
            </h1>
            <h2 className="text-slate-500 mt-1 max-w-lg text-sm">
              A melhor plataforma para consulta de compatibilidade de películas 3D, downloads de utilitários e troca de conhecimento entre lojas de informática, eletrônica e assistências técnicas de celular do Brasil.
            </h2>
          </div>
          <button className="flex items-center gap-2 bg-white border border-slate-200 shadow-sm px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            <LogIn size={16} /> Entrar
          </button>
        </div>

        {/* Search Input */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="text-slate-400" size={20} />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-4 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm transition-all"
            placeholder="Qual aparelho o cliente trouxe? (Ex: Moto G52)"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        {/* Canvas Display */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden relative">
          <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Resultados da Busca</span>
          </div>
          <div className="p-4 flex justify-center">
            <canvas 
              ref={canvasRef} 
              width={600} 
              height={500} 
              className="max-w-full h-auto bg-white"
              style={{ pointerEvents: 'none' /* Evita clicar/selecionar */ }}
            />
          </div>
        </div>
        {/* SEO Text Section (Visible for Google, subtle for users) */}
        <div className="mt-12 pt-8 border-t border-slate-200 text-xs text-slate-400 leading-relaxed text-justify">
          <p className="mb-2">
            <strong>Portal do Técnico</strong> é a solução definitiva para o lojista de celular e assistência técnica. Descubra a <em>tabela de películas compatíveis</em> em tempo real e saiba exatamente qual <strong>película 3D, de vidro, hydrogel ou cerâmica</strong> serve em cada aparelho. Nosso banco de dados unifica informações essenciais para revendedores e distribuidores no atacado de peças e acessórios para smartphone.
          </p>
          <p>
            Pare de perder vendas por não saber a compatibilidade de películas de celular. Compartilhe conhecimento com outras <strong>lojas de celulares, informática e eletrônica do Brasil</strong> e faça downloads de utilitários cruciais para o seu negócio de conserto de celular render mais.
          </p>
        </div>
      </div>
    </div>
  );
}
