import React, { useState } from 'react';

// Estilos para este componente
const cepContainerStyle = {
  maxWidth: '400px',
  margin: '2rem auto',
  padding: '1rem',
  border: '1px solid #ddd',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
};

const inputStyle = {
  width: 'calc(100% - 22px)',
  padding: '10px',
  marginBottom: '10px',
  border: '1px solid #ccc',
  borderRadius: '4px',
};

const buttonStyle = {
  width: '100%',
  padding: '10px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

function Cep() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [erro, setErro] = useState(null);

  const handleSearch = async () => {
    // Limpa estados anteriores
    setEndereco(null);
    setErro(null);

    // Validação simples
    if (cep.length !== 8 || !/^[0-9]+$/.test(cep)) {
      setErro('CEP inválido. Digite 8 números, sem traço.');
      return;
    }

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!response.ok) {
        throw new Error('Erro ao buscar CEP.');
      }
      const data = await response.json();

      // ViaCEP retorna 'erro: true' para CEPs que não existem
      if (data.erro) {
        setErro('CEP não encontrado.');
      } else {
        setEndereco(data);
      }
    } catch (error) {
      setErro(error.message);
    }
  };

  return (
    <div style={cepContainerStyle}>
      <h2>Busca de CEP</h2>
      <input
        type="text"
        value={cep}
        onChange={(e) => setCep(e.target.value)}
        placeholder="Digite o CEP (apenas números)"
        maxLength="8"
        style={inputStyle}
      />
      <button onClick={handleSearch} style={buttonStyle}>Buscar</button>

      {/* Exibe a mensagem de erro, se houver */}
      {erro && <p style={{ color: 'red' }}>{erro}</p>}

      {/* Exibe o resultado, se houver */}
      {endereco && (
        <div style={{ marginTop: '1rem' }}>
          <h4>Resultado:</h4>
          <p><strong>Logradouro:</strong> {endereco.logradouro}</p>
          <p><strong>Bairro:</strong> {endereco.bairro}</p>
          <p><strong>Cidade:</strong> {endereco.localidade}</p>
          <p><strong>Estado:</strong> {endereco.uf}</p>
          <p><strong>IBGE:</strong> {endereco.ibge}</p>
        </div>
      )}
    </div>
  );
}

export default Cep;