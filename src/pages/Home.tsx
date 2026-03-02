import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [estatisticas, setEstatisticas] = useState({ ativos: 0, planos: 0, faturamento: 0, planoLider: "---" });

  useEffect(() => {
    // Mantida a base de carregamento original
    fetch('http://127.0.0.1:5000/praticantes?status_filtro=1')
      .then(res => res.json())
      .then(data => setEstatisticas(prev => ({ ...prev, ativos: data.length })))
      .catch(err => console.error("Erro:", err));
      
    fetch('http://127.0.0.1:5000/planos')
      .then(res => res.json())
      .then(data => setEstatisticas(prev => ({ ...prev, planos: data.length })))
      .catch(err => console.error("Erro:", err));

    // Nova chamada para os relatórios solicitados
    fetch('http://127.0.0.1:5000/relatorios/geral')
      .then(res => res.json())
      .then(data => setEstatisticas(prev => ({ 
        ...prev, 
        faturamento: data.faturamento_mes,
        planoLider: data.planos[0]?.nome || "---"
      })))
      .catch(err => console.error("Erro Relatório:", err));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* 1. Cabeçalho Centralizado */}
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-black text-zinc-800 uppercase italic leading-none tracking-tighter">Painel de Controle</h2>
      </div>

      {/* 2. Grid Horizontal (Abaixo da Navbar/Título) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {/* Card Praticantes */}
        <Link to="/praticantes" className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm flex justify-between items-center group hover:border-red-500 transition-all">
          <div>
            <p className="text-zinc-400 text-[10px] font-black uppercase tracking-tighter group-hover:text-red-500">Praticantes Ativos</p>
            <h3 className="text-4xl font-black text-zinc-800 mt-1">{estatisticas.ativos}</h3>
          </div>
          <div className="h-14 w-14 bg-zinc-50 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-red-50">👤</div>
        </Link>

        {/* Card Planos */}
        <Link to="/planos" className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm flex justify-between items-center group hover:border-red-500 transition-all">
          <div>
            <p className="text-zinc-400 text-[10px] font-black uppercase tracking-tighter group-hover:text-red-500">Planos Disponíveis</p>
            <h3 className="text-4xl font-black text-zinc-800 mt-1">{estatisticas.planos}</h3>
          </div>
          <div className="h-14 w-14 bg-zinc-50 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-red-50">📋</div>
        </Link>
      </div>

      {/* 3. Área de Relatórios e Gráficos (Espaço novo liberado) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Card Faturamento Mensal */}
        <div className="md:col-span-2 bg-zinc-900 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col justify-center">
          <p className="text-red-600 font-black uppercase text-[10px] tracking-[0.3em] mb-2">Faturamento do Mês</p>
          <h4 className="text-5xl font-black text-white italic tracking-tighter">
            R$ {estatisticas.faturamento.toFixed(2)}
          </h4>
          <div className="absolute -right-5 -bottom-5 text-white/5 text-8xl font-black italic">$$$</div>
        </div>

        {/* Card Plano Mais Aderido */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-sm flex flex-col justify-center text-center">
          <p className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-2">Plano Líder</p>
          <h4 className="text-xl font-black text-zinc-800 uppercase italic leading-tight">
            {estatisticas.planoLider}
          </h4>
        </div>
      </div>

      {/* Banner FTV Gonzaga */}
      <Link to="/pagamentos" className="bg-zinc-100 p-6 rounded-[2rem] group block hover:bg-zinc-200 transition-all">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-zinc-800 font-black uppercase italic text-sm">Futevôlei Gonzaga</h4>
            <p className="text-zinc-500 text-[10px] font-bold mt-1">Clique para gerenciar mensalidades e fluxos.</p>
          </div>
          <span className="text-zinc-400 font-black group-hover:text-red-600">→</span>
        </div>
      </Link>
    </div>
  );
}