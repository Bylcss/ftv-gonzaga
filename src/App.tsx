import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Praticantes from './pages/Praticantes';
import Planos from './pages/Planos';
import Pagamentos from './pages/Pagamentos';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar /> {/* Única barra no topo */}
        <main className="py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/praticantes" element={<Praticantes />} />
            <Route path="/planos" element={<Planos />} />
            <Route path="/pagamentos" element={<Pagamentos />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;