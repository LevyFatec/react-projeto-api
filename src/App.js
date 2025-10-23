import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Cep from './cep';
import PrevisaoClima from './previsaoclima';
import Commodities from './commodities';

// Estilos básicos para a navegação (opcional, mas recomendado)
const navStyle = {
  display: 'flex',
  justifyContent: 'space-around',
  padding: '1rem',
  backgroundColor: '#f0f0f0',
  borderBottom: '1px solid #ccc',
};

const linkStyle = {
  textDecoration: 'none',
  color: '#333',
  fontWeight: 'bold',
  padding: '0.5rem',
};

// Componente simples para a página inicial
function Home() {
  return (
    <div style={{ padding: '1rem' }}>
      <h2>Página Inicial</h2>
      <p>Seja bem-vindo à aplicação. Use a navegação acima para acessar as funcionalidades.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* Menu de Navegação */}
      <nav style={navStyle}>
        <Link to="/" style={linkStyle}>Início</Link>
        <Link to="/cep" style={linkStyle}>Buscar CEP</Link>
        <Link to="/clima" style={linkStyle}>Previsão do Clima</Link>
        <Link to="/commodities" style={linkStyle}>Cotação</Link>
      </nav>

      {/* Define as Rotas */}
      <div style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cep" element={<Cep />} />
          <Route path="/clima" element={<PrevisaoClima />} />
          <Route path="/commodities" element={<Commodities />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;