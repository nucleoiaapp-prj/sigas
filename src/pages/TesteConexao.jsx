// src/pages/TesteConexao.jsx
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

const TesteConexao = () => {
  const [status, setStatus] = useState('Conectando...');

  useEffect(() => {
    const testarConexao = async () => {
      const { data, error } = await supabase.from('pedido').select('*').limit(1);

      if (error) {
        setStatus(`Erro: ${error.message}`);
      } else {
        setStatus('Conexão bem-sucedida! Tabela "pedido" acessível.');
      }
    };

    testarConexao();
  }, []);

  return (
    <div className="p-6 text-white">
      <h1 className="text-xl font-bold">Teste de Conexão com Supabase</h1>
      <p>{status}</p>
    </div>
  );
};

export default TesteConexao;
