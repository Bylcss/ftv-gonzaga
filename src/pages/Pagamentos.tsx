import { useEffect, useState } from 'react';

interface Pagamento {
  id: number;
  praticante_nome: string;
  data_vencimento: string;
  valor: number;
}

export default function Pagamentos() {
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([]);
  const [termoBusca, setTermoBusca] = useState(''); // ADICIONADO: Estado para a busca

  // 1. Carregar pagamentos pendentes
  const carregarPagamentos = () => {
    // AJUSTADO: Incluído parâmetro de busca na URL
    fetch(`http://127.0.0.1:5000/pagamentos/pendentes?busca=${termoBusca}`)
      .then(res => res.json())
      .then(setPagamentos)
      .catch(err => console.error("Erro ao buscar pagamentos:", err));
  };

  useEffect(() => {
    carregarPagamentos();
  }, [termoBusca]); // ADICIONADO: Reage a mudanças no termo de busca

  // 2. Função para dar baixa no pagamento
  const darBaixa = async (id: number) => {
    if (!confirm("Confirmar recebimento deste pagamento?")) return;

    try {
      const response = await fetch(`http://127.0.0.1:5000/pagamentos/baixar/${id}`, {
        method: 'PUT',
      });

      if (response.ok) {
        setPagamentos(prev => prev.filter(p => p.id !== id));
        alert("Pagamento baixado com sucesso!");
      } else {
        alert("Erro ao processar baixa.");
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      {/* Cabeçalho Estilizado */}
      <div className="mb-10">
        <h2 className="text-3xl font-black text-zinc-800 uppercase italic leading-none tracking-tighter">
          Pagamentos
        </h2>
        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-red-600 rounded-full animate-pulse" />
            <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">
              Pendências Financeiras
            </p>
          </div>
        </div>
      </div>

      {/* NOVO: Campo de Busca Estilizado */}
      <div className="mb-8">
        <input 
          type="text" 
          placeholder="PROCURAR ALUNO..." 
          className="w-full bg-zinc-50 border-none rounded-2xl p-4 text-[10px] font-black uppercase placeholder:text-zinc-300 focus:ring-2 focus:ring-red-500 transition-all"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
        />
      </div>

      {/* Lista de Cards */}
      <div className="space-y-4">
        {pagamentos.length === 0 ? (
          <div className="bg-zinc-50 border-2 border-dashed border-zinc-100 rounded-3xl p-10 text-center">
            <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">
              Nenhum pagamento pendente
            </p>
          </div>
        ) : (
          pagamentos.map((pag) => (
            <div 
              key={pag.id} 
              className="bg-white p-6 rounded-[2rem] border border-zinc-100 flex justify-between items-center group hover:shadow-xl hover:shadow-zinc-200/50 transition-all"
            >
              <div className="flex flex-col">
                <h3 className="font-black text-base uppercase text-zinc-800 tracking-tight">
                  {pag.praticante_nome}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-black uppercase text-red-600 bg-red-50 px-2 py-0.5 rounded-md">
                    Venc: {pag.data_vencimento}
                  </span>
                  <span className="text-zinc-300 text-[10px]">|</span>
                  <span className="text-[11px] font-black uppercase text-zinc-400">
                    R$ {pag.valor.toFixed(2)}
                  </span>
                </div>
              </div>

              <button 
                onClick={() => darBaixa(pag.id)}
                className="bg-zinc-900 text-white text-[10px] font-black px-6 py-3 rounded-2xl uppercase hover:bg-red-600 transition-all shadow-lg hover:shadow-red-200 active:scale-95"
              >
                Dar Baixa
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}