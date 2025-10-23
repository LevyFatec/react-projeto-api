import React, { useState, useEffect } from 'react';

// API para buscar as cotações mais recentes (last)
// Vamos buscar Dólar, Euro, Libra e Bitcoin, todos contra o Real (BRL)
const API_URL = 'https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL';

// Estilos
const containerStyle = {
  maxWidth: '900px',
  margin: '2rem auto',
  padding: '1rem',
};

// Estilo para o grid de cartões
const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', // Design responsivo
  gap: '1.5rem',
};

// Estilo para cada cartão de cotação
const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '1.5rem',
  backgroundColor: '#f9f9f9',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
};

const cardTitleStyle = {
  fontSize: '1.25rem',
  fontWeight: 'bold',
  marginBottom: '1rem',
  borderBottom: '1px solid #eee',
  paddingBottom: '0.5rem',
};

const cardValueStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  margin: '0.5rem 0',
};

// Componente para exibir a variação com cor (verde/vermelho)
function Variacao({ valor }) {
  const variacaoNum = parseFloat(valor);
  const cor = variacaoNum > 0 ? 'green' : (variacaoNum < 0 ? 'red' : 'gray');
  const simbolo = variacaoNum > 0 ? '▲' : (variacaoNum < 0 ? '▼' : '');

  return (
    <p style={{ color: cor, fontWeight: 'bold', fontSize: '1.1rem' }}>
      {simbolo} {variacaoNum.toFixed(2)}%
    </p>
  );
}

function Commodities() {
  // O estado agora irá guardar um objeto com várias cotações
  const [cotacoes, setCotacoes] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCotacoes = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Erro ao buscar cotações.');
        }
        const data = await response.json();
        
        // O 'data' agora é um objeto: { USDBRL: {...}, EURBRL: {...}, ... }
        setCotacoes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCotacoes();
  }, []); // Roda apenas uma vez

  // Explicação sobre a API
  const ExplicacaoAPI = () => (
    <p style={{ textAlign: 'center', color: '#555', marginBottom: '2rem' }}>
      <b>Nota:</b> APIs de commodities tradicionais (petróleo, soja, café) geralmente exigem chaves pagas.
      Para este exemplo, estamos usando uma API pública que foca nos principais
      indicadores financeiros do país (Dólar) e do mundo (Euro, Libra, Bitcoin).
    </p>
  );

  if (loading) {
    return <p style={{ textAlign: 'center' }}>Carregando cotações...</p>;
  }

  if (error) {
    return <p style={{ color: 'red', textAlign: 'center' }}>Erro: {error}</p>;
  }

  if (!cotacoes) {
    return null;
  }

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center' }}>Cotações Nacionais e Mundiais</h2>
      <ExplicacaoAPI />
      
      {/* Convertemos o objeto 'cotacoes' em um array de seus valores
        para podermos usar o .map() e renderizar cada um
      */}
      <div style={gridStyle}>
        {Object.values(cotacoes).map((cotacao) => (
          <div key={cotacao.code} style={cardStyle}>
            {/* 'name' vem da API, ex: "Dólar Americano/Real Brasileiro" */}
            <h3 style={cardTitleStyle}>{cotacao.name}</h3>
            
            <p style={{ color: '#555' }}>Valor (Venda):</p>
            <p style={cardValueStyle}>
              {/* Formata o valor como moeda (BRL) */}
              {parseFloat(cotacao.bid).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              })}
            </p>
            
            <Variacao valor={cotacao.pctChange} />
            
            <div style={{ fontSize: '0.9rem', color: '#333', marginTop: '1rem' }}>
              <p>Máxima: {parseFloat(cotacao.high).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
              <p>Mínima: {parseFloat(cotacao.low).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Commodities;