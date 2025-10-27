// src/pages/NovoPedido.jsx
import React, { useState } from 'react';
import PedidoForm from '@/components/PedidoForm';
import { salvarPedido } from '@/lib/pedidoService';
import { toast } from '@/components/ui/use-toast';

const NovoPedido = () => {
  const [formAberto, setFormAberto] = useState(true);

  const handleSubmit = async (formData) => {
    const { data, error } = await salvarPedido(formData);
    console.log('Resposta do salvarPedido:', { data, error }); // Log para debug
    if (error) {
      toast({
        title: 'Erro ao salvar pedido',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Pedido salvo com sucesso!',
        description: `ID do pedido: ${data[0].id}`,
      });
      setFormAberto(false);
    }
  };

  return (
    <>
      {formAberto && (
        <PedidoForm
          onClose={() => setFormAberto(false)}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
};

export default NovoPedido;
