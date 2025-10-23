import React, { useState, useEffect } from 'react';

// API pública e sem chave: wttr.in
const API_BASE_URL = 'https://wttr.in/';

// Estilos
const climaContainerStyle = {
  maxWidth: '400px',
  margin: '2rem auto',
  padding: '1rem',
  border: '1px solid #ddd',
  borderRadius: '8px',
  backgroundColor: '#e6f7ff',
  textAlign: 'center',
};

// Estilos para o formulário de busca
const formStyle = {
  display: 'flex',
  marginBottom: '1rem',
  gap: '10px', // Espaçamento entre o input e o botão
};

const inputStyle = {
  flex: 1, // Faz o input ocupar o espaço disponível
  padding: '10px',
  fontSize: '1rem',
  border: '1px solid #ccc',
  borderRadius: '4px',
};

const buttonStyle = {
  padding: '10px 15px',
  fontSize: '1rem',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

function PrevisaoClima() {
  // Estado para o que o usuário está digitando
  const [inputCidade, setInputCidade] = useState('Sao Paulo');
  // Estado para a cidade que foi efetivamente pesquisada
  const [cidadePesquisada, setCidadePesquisada] = useState('Sao Paulo');
  
  const [clima, setClima] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // O 'useEffect' agora depende de 'cidadePesquisada'.
  // Ele só roda quando o usuário clica em "Buscar" e esse estado muda.
  useEffect(() => {
    const fetchClima = async () => {
      // Evita buscar se a cidade estiver vazia
      if (!cidadePesquisada) return;

      setLoading(true);
      setError(null);
      setClima(null); // Limpa o clima anterior
      
      // 'encodeURIComponent' trata nomes com espaços ou acentos (ex: "Rio de Janeiro")
      const URL_API = `${API_BASE_URL}${encodeURIComponent(cidadePesquisada)}?format=j1`;
      
      try {
        const response = await fetch(URL_API);
        if (!response.ok) {
          throw new Error(`Erro ao buscar dados: ${response.statusText}`);
        }
        const data = await response.json();
        
        // Verificamos se a API encontrou a cidade (ela retorna 'nearest_area')
        if (data && data.nearest_area && data.nearest_area.length > 0) {
          setClima(data);
        } else {
           throw new Error('Cidade não encontrada. Verifique a ortografia.');
        }

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClima();
  }, [cidadePesquisada]); // <-- A dependência agora é a cidade pesquisada

  // Função chamada quando o formulário é enviado (clique no botão ou "Enter")
  const handleSearch = (e) => {
    e.preventDefault(); // Impede o recarregamento da página
    if (inputCidade.trim() === '') {
      setError('Por favor, digite o nome de uma cidade.');
      return;
    }
    // Define a cidade pesquisada, o que dispara o useEffect
    setCidadePesquisada(inputCidade);
  };

  return (
    <div style={climaContainerStyle}>
      <h2>Previsão do Tempo</h2>
      
      {/* Formulário de Busca */}
      <form onSubmit={handleSearch} style={formStyle}>
        <input 
          type="text"
          value={inputCidade}
          onChange={(e) => setInputCidade(e.target.value)}
          placeholder="Digite o nome da cidade"
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>
          Buscar
        </button>
      </form>

      <hr style={{ margin: '1rem 0' }} />

      {/* Lógica de exibição (Loading, Erro, Sucesso) */}
      {loading && <p>Carregando previsão do tempo...</p>}
      
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Exibe o clima apenas se não estiver carregando e se 'clima' tiver dados */}
      {!loading && clima && (
        <>
          {/* A API wttr.in retorna a localidade mais próxima */}
          <h3>{clima.nearest_area[0].areaName[0].value}, {clima.nearest_area[0].country[0].value}</h3>
          
          <p style={{ fontSize: '1.2rem', textTransform: 'capitalize' }}>
            {clima.current_condition[0].lang_pt[0].value}
          </p>
          <p style={{ fontSize: '2.5rem', margin: '0' }}>
            {clima.current_condition[0].temp_C} °C
          </p>
          <p>Sensação térmica: {clima.current_condition[0].FeelsLikeC} °C</p>
          <p>Umidade: {clima.current_condition[0].humidity}%</p>
          <p>Vento: {clima.current_condition[0].windspeedKmph} km/h</p>
        </>
      )}
    </div>
  );
}

export default PrevisaoClima;