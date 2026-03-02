import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <>
      {/* BARRA SUPERIOR ÚNICA */}
      <nav className="bg-black text-white p-4 flex items-center gap-4 sticky top-0 z-50 shadow-md">
        <button 
          onClick={() => setMenuAberto(!menuAberto)} 
          className="hover:text-red-500 transition-colors p-1"
        >
          {/* ÍCONE DE 3 RISQUINHOS */}
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-xl font-black uppercase tracking-tighter">
          FUTEVÔLEI <span className="text-red-600">GONZAGA</span>
        </h1>
      </nav>

      {/* MENU LATERAL (SIDEBAR) */}
      <div className={`fixed top-0 left-0 h-full bg-zinc-900 text-white w-64 transform ${
        menuAberto ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out z-[60] shadow-2xl border-r border-zinc-800`}>
        <div className="p-10 flex flex-col gap-6 mt-16">
          <Link to="/" onClick={() => setMenuAberto(false)} className="text-lg hover:text-red-500 font-bold border-b border-zinc-800 pb-2">Início</Link>
          <Link to="/praticantes" onClick={() => setMenuAberto(false)} className="text-lg hover:text-red-500 font-bold border-b border-zinc-800 pb-2">Praticantes</Link>
          <Link to="/planos" onClick={() => setMenuAberto(false)} className="text-lg hover:text-red-500 font-bold border-b border-zinc-800 pb-2">Planos</Link>
          <Link to="/pagamentos" onClick={() => setMenuAberto(false)} className="text-lg hover:text-red-500 font-bold border-b border-zinc-800 pb-2">Pagamentos</Link>
        </div>
      </div>
      
      {/* FUNDO ESCURO AO ABRIR MENU */}
      {menuAberto && (
        <div 
          className="fixed inset-0 bg-black/60 z-[55] backdrop-blur-sm" 
          onClick={() => setMenuAberto(false)} 
        />
      )}
    </>
  );
}