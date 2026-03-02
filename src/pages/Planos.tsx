import { useEffect, useState } from 'react';

interface Plano {
  id: number;
  nome: string;
  valor: number;
}

export default function Planos() {
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ nome: '', valor: '' });

  const carregarPlanos = () => {
    fetch('http://127.0.0.1:5000/planos')
      .then(res => res.json())
      .then(setPlanos);
  };

  useEffect(() => { carregarPlanos(); }, []);

  const handleEditar = (plano: Plano) => {
    setEditandoId(plano.id);
    setFormData({ nome: plano.nome, valor: String(plano.valor) });
  };

  const handleExcluir = async (id: number) => {
    if (!confirm("Excluir este plano?")) return;
    const res = await fetch(`http://127.0.0.1:5000/planos/${id}`, { method: 'DELETE' });
    if (res.ok) carregarPlanos();
    else {
        const err = await res.json();
        alert(err.erro);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editandoId ? `http://127.0.0.1:5000/planos/${editandoId}` : 'http://127.0.0.1:5000/planos';
    const method = editandoId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: formData.nome, valor: Number(formData.valor) })
    });

    if (res.ok) {
      setFormData({ nome: '', valor: '' });
      setEditandoId(null);
      carregarPlanos();
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-black text-zinc-800 uppercase italic mb-8">Planos</h2>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-[2rem] shadow-xl border border-zinc-100 mb-10">
        <div className="grid grid-cols-1 gap-4">
          <label className="text-[10px] font-black text-zinc-400 uppercase ml-2">Nome do Plano</label>
          <input 
            type="text" placeholder="EX: MENSAL, TRIMESTRAL"
            className="bg-zinc-50 border-none rounded-2xl p-4 text-xs font-black uppercase"
            value={formData.nome}
            onChange={e => setFormData({...formData, nome: e.target.value})}
            required
          />
          <label className="text-[10px] font-black text-zinc-400 uppercase ml-2">Valor (R$)</label>
          <input 
            type="number" placeholder="0.00"
            className="bg-zinc-50 border-none rounded-2xl p-4 text-xs font-black"
            value={formData.valor}
            onChange={e => setFormData({...formData, valor: e.target.value})}
            required
          />
          <button type="submit" className="bg-red-600 text-white font-black uppercase text-xs p-5 rounded-2xl hover:bg-zinc-900 transition-all">
            {editandoId ? 'Atualizar Plano' : 'Criar Novo Plano'}
          </button>
        </div>
      </form>

      {/* Lista */}
      <div className="space-y-4">
        {planos.map(plano => (
          <div key={plano.id} className="bg-white p-6 rounded-3xl border border-zinc-100 flex justify-between items-center group">
            <div>
              <h3 className="font-black text-zinc-800 uppercase text-lg italic">{plano.nome}</h3>
              <p className="text-red-600 font-black text-sm">R$ {plano.valor.toFixed(2)}</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => handleEditar(plano)} className="text-[10px] font-black text-zinc-300 uppercase hover:text-red-600">Editar</button>
              <button onClick={() => handleExcluir(plano.id)} className="text-[10px] font-black text-zinc-300 uppercase hover:text-zinc-900">Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}