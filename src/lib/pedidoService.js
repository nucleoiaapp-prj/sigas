// lib/pedidoService.js
import { supabase } from './supabaseClient';

export async function salvarPedido(pedido) {
  console.log('Inicio pedidoService'); // <-- log para debug
  if (pedido.id) {
    // Atualizar pedido existente
    const { data, error } = await supabase
      .from('pedido')
      .update(pedido)
      .eq('id', pedido.id);

    return { data, error };
  } else {
    // Inserir novo pedido
    console.log('Inserindo novo pedido:', pedido); // <-- log para debug

    const { data, error } = await supabase
      .from('pedido')
      .insert([pedido]);

    return { data, error };
  }
}
