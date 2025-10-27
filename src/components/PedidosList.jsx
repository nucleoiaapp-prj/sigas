import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Edit, MapPin, Calendar, User, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabaseClient';

const PedidosList = ({ searchTerm, filterStatus }) => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    console.log('Pedidos carregados:');
    const fetchPedidos = async () => {
      const { data, error } = await supabase
        .from('pedido')
        .select('*');

      if (error) {
        console.error('Erro ao buscar pedidos:', error);
        toast({ title: 'Erro ao carregar pedidos.' });
      } else {
        console.log('Set pedidos:', data);
        setPedidos(data);
      }

      setLoading(false);
    };

    fetchPedidos();
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      pendente: 'bg-orange-500/20 text-orange-300',
      agendado: 'bg-blue-500/20 text-blue-300',
      em_andamento: 'bg-purple-500/20 text-purple-300',
      concluido: 'bg-green-500/20 text-green-300'
    };
    return colors[status] || 'bg-gray-500/20 text-gray-300';
  };

  const getPriorityColor = (prioridade) => {
    const colors = {
      baixa: 'bg-gray-500/20 text-gray-300',
      normal: 'bg-blue-500/20 text-blue-300',
      alta: 'bg-orange-500/20 text-orange-300',
      urgente: 'bg-red-500/20 text-red-300'
    };
    return colors[prioridade] || 'bg-gray-500/20 text-gray-300';
  };

  const filteredPedidos = pedidos.filter(pedido => {
    const matchesSearch = searchTerm === '' || 
      pedido.cliente?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pedido.endereco?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pedido.id?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'todos' || pedido.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const handleViewPedido = (pedido) => {
    toast({
      title: "🚧 Esta funcionalidade não está implementada ainda—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const handleEditPedido = (pedido) => {
    toast({
      title: "🚧 Esta funcionalidade não está implementada ainda—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  if (loading) {
    return <div className="p-6 text-white">Carregando pedidos...</div>;
  }
  
  function formatarTelefone(numero) {
  if (!numero || numero.length !== 11) {
    return `O Telefone deve ter 11 dígitos, favor atualizar - ${numero}`;
  }

  const ddd = numero.slice(0, 2);
  const parte1 = numero.slice(2, 7);
  const parte2 = numero.slice(7, 11);

  return `(${ddd}) ${parte1}.${parte2}`;
}

function formatarTexto(texto) {
  if (!texto) return '';
  return texto
    .split(' ')
    .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1).toLowerCase())
    .join(' ');
}



  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden">
      <div className="p-6 border-b border-white/20">
        <h3 className="text-xl font-semibold text-white">
          Pedidos ({filteredPedidos.length})
        </h3>
      </div>

      <div className="divide-y divide-white/10">
        {filteredPedidos.map((pedido, index) => (
          <motion.div
            key={pedido.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 hover:bg-white/5 transition-colors duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-blue-400 font-medium">{pedido.id}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(pedido.status)}`}>
                    {pedido.status?.replace('_', ' ').toUpperCase()}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(pedido.prioridade)}`}>
                    {pedido.prioridade?.toUpperCase()}
                  </span>
                </div>

                <h4 className="text-white font-semibold text-lg mb-2">{formatarTexto(pedido.cliente)}</h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {formatarTexto(pedido.endereco)}
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      {formatarTelefone(pedido.telefone)}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Criado em {new Date(pedido.created_at).toLocaleDateString()}
                    </div>
                    <div className="flex items-center" title="Contato">
                      <User className="w-4 h-4 mr-2" />
                      {formatarTexto(pedido.contato)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <Button
                  onClick={() => handleViewPedido(pedido)}
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Eye className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => handleEditPedido(pedido)}
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredPedidos.length === 0 && (
        <div className="p-12 text-center">
          <p className="text-gray-400">Nenhum pedido encontrado com os filtros aplicados.</p>
        </div>
      )}
    </div>
  );
};

export default PedidosList;
