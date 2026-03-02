import { useEffect, useState } from 'react';

interface Plano { id: number; nome: string; }
interface Praticante {
  id: number;
  nome: string;
  telefone: string;
  plano_id: number;
  plano_nome: string;
  ativo: number; 
  data_nascimento?: string; // Adicionado para suporte à edição
}

export default function Praticantes() {
  const [praticantes, setPraticantes] = useState<Praticante[]>([]);
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [filtroAtivo, setFiltroAtivo] = useState(1);
  const [termoBusca, setTermoBusca] = useState('');
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  
  const [formData, setFormData] = useState({
    nome: '', telefone: '', plano_id: '', data_nascimento: '', ativo: '1'
  });

  // --- FUNÇÃO DE LIMPEZA ---
  const limparFormulario = () => {
    setEditandoId(null);
    setMostrarForm(false);
    setFormData({ nome: '', telefone: '', plano_id: '', data_nascimento: '', ativo: '1' });
  };

  useEffect(() => {
    carregarDados();
  }, [filtroAtivo, termoBusca]);

  const carregarDados = async () => {
    try {
      const resP = await fetch(`http://127.0.0.1:5000/praticantes?status_filtro=${filtroAtivo}&busca=${termoBusca}`);
      const dataP = await resP.json();
      setPraticantes(dataP);

      const resPl = await fetch('http://127.0.0.1:5000/planos');
      const dataPl = await resPl.json();
      setPlanos(dataPl);
    } catch (err) { console.error(err); }
  };

  const handleEditar = (aluno: Praticante) => {
    setEditandoId(aluno.id);
    setMostrarForm(true);
    setFormData({
      nome: aluno.nome,
      telefone: aluno.telefone,
      plano_id: String(aluno.plano_id),
      // CORREÇÃO: Pega a data que vem do aluno (Backend envia em AAAA-MM-DD)
      data_nascimento: aluno.data_nascimento || '', 
      ativo: String(aluno.ativo)
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExcluir = async (id: number) => {
    if (!confirm("Deseja realmente excluir este praticante?")) return;
    try {
      const res = await fetch(`http://127.0.0.1:5000/praticantes/${id}`, { method: 'DELETE' });
      if (res.ok) { carregarDados(); }
    } catch (err) { alert("Erro ao excluir"); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editandoId ? `http://127.0.0.1:5000/praticantes/${editandoId}` : 'http://127.0.0.1:5000/praticantes';
    try {
      const res = await fetch(url, {
        method: editandoId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, plano_id: Number(formData.plano_id), ativo: Number(formData.ativo) })
      });
      if (res.ok) {
        limparFormulario(); 
        carregarDados();
      }
    } catch (err) { alert("Erro na operação"); }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeInDown 0.3s ease-out forwards; }
      `}</style>

      <div className="flex justify-between items-end mb-8">
        <h2 className="text-3xl font-black text-zinc-800 uppercase italic leading-none tracking-tighter">Praticantes</h2>
        
        <div className="flex gap-2">
          <button 
            onClick={() => (mostrarForm || editandoId) ? limparFormulario() : setMostrarForm(true)}
            className={`text-[10px] font-black px-4 py-2 rounded-full uppercase transition-all shadow-lg ${
              (mostrarForm || editandoId) ? 'bg-zinc-900 text-white' : 'bg-red-600 text-white shadow-red-200'
            }`}
          >
            {(mostrarForm || editandoId) ? 'Fechar' : 'Cadastrar Novo'}
          </button>

          <button 
            onClick={() => setFiltroAtivo(filtroAtivo === 1 ? 0 : 1)}
            className={`text-[10px] font-black px-4 py-2 rounded-full uppercase transition-all shadow-lg ${
              filtroAtivo === 1 ? 'bg-zinc-100 text-zinc-500 hover:bg-zinc-900 hover:text-white' : 'bg-zinc-900 text-white shadow-zinc-200'
            }`}
          >
            {filtroAtivo === 1 ? 'Ver Inativos' : 'Ver Ativos'}
          </button>
        </div>
      </div>

      {(mostrarForm || editandoId) && (
        <form onSubmit={handleSubmit} className="animate-fade-in bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-zinc-200/50 border border-zinc-100 mb-12">
          <div className="grid grid-cols-1 gap-4">
            <label className="text-[10px] font-black text-zinc-800 uppercase ml-2 mb-[-10px] block">Nome do Aluno</label>
            <input 
              type="text" placeholder="NOME DO ALUNO" 
              className="w-full bg-zinc-50 border-none rounded-2xl p-4 text-xs font-black uppercase placeholder:text-zinc-300 focus:ring-2 focus:ring-red-500"
              value={formData.nome}
              onChange={e => setFormData({...formData, nome: e.target.value})}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-zinc-800 uppercase ml-2 mb-1 block">Telefone</label>
                <input 
                  type="text" placeholder="TELEFONE" 
                  className="w-full bg-zinc-50 border-none rounded-2xl p-4 text-xs font-black focus:ring-2 focus:ring-red-500"
                  value={formData.telefone}
                  onChange={e => setFormData({...formData, telefone: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-zinc-800 uppercase ml-2 mb-1 block">Data Nasc.</label>
                <input 
                  type="date" 
                  className="w-full bg-zinc-50 border-none rounded-2xl p-4 text-xs font-black uppercase text-zinc-400 focus:ring-2 focus:ring-red-500"
                  value={formData.data_nascimento}
                  onChange={e => setFormData({...formData, data_nascimento: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-zinc-800 uppercase ml-2 mb-1 block">Plano</label>
                <select 
                  className="w-full bg-zinc-50 border-none rounded-2xl p-4 text-xs font-black uppercase text-zinc-400 focus:ring-2 focus:ring-red-500 appearance-none"
                  value={formData.plano_id}
                  onChange={e => setFormData({...formData, plano_id: e.target.value})}
                  required
                >
                  <option value="">PLANO</option>
                  {planos.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black text-zinc-800 uppercase ml-2 mb-1 block">Status</label>
                <select 
                  className="w-full bg-zinc-50 border-none rounded-2xl p-4 text-xs font-black uppercase text-zinc-400 focus:ring-2 focus:ring-red-500 appearance-none"
                  value={formData.ativo}
                  onChange={e => setFormData({...formData, ativo: e.target.value})}
                >
                  <option value="1">ATIVO</option>
                  <option value="2">PAUSA</option>
                  <option value="0">INATIVO</option>
                </select>
              </div>
            </div>
            <button type="submit" className="w-full bg-red-600 text-white font-black uppercase text-xs p-5 rounded-2xl hover:bg-zinc-900 transition-all shadow-lg shadow-red-200 mt-2">
              {editandoId ? 'SALVAR ALTERAÇÕES' : 'CADASTRAR ALUNO'}
            </button>
            <button 
              type="button" 
              onClick={limparFormulario} 
              className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-2 hover:text-red-600 transition-colors"
            >
              Cancelar e Limpar
            </button>
          </div>
        </form>
      )}

      <div className="mb-6">
        <label className="text-[10px] font-black text-zinc-400 uppercase ml-4 mb-2 block tracking-[0.2em]">Procurar Aluno</label>
        <input 
          type="text" 
          placeholder="DIGITE O NOME PARA FILTRAR..." 
          className="w-full bg-white border-2 border-zinc-100 rounded-2xl p-4 text-xs font-black uppercase placeholder:text-zinc-300 focus:border-red-500 transition-all shadow-sm"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {praticantes.map(aluno => (
          <div key={aluno.id} className="bg-white p-6 rounded-3xl border border-zinc-100 flex justify-between items-center group hover:border-red-500 transition-all shadow-sm">
            <div>
              <div className="flex items-center gap-3">
                <span className={`h-2.5 w-2.5 rounded-full ${
                  aluno.ativo === 1 ? 'bg-green-500' : aluno.ativo === 2 ? 'bg-amber-500' : 'bg-red-500'
                }`} />
                <h3 className="font-black text-zinc-800 uppercase text-base tracking-tight">{aluno.nome}</h3>
              </div>
              <p className="text-[10px] font-black text-red-600 uppercase mt-1.5 tracking-[0.2em]">
                {aluno.plano_nome} <span className="text-zinc-300 mx-2">|</span> {aluno.telefone}
              </p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => handleEditar(aluno)} className="text-[10px] font-black text-zinc-300 uppercase hover:text-red-600 transition-colors">Editar</button>
              <button onClick={() => handleExcluir(aluno.id)} className="text-[10px] font-black text-zinc-300 uppercase hover:text-zinc-900 transition-colors">Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}