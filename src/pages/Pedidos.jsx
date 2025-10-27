import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Upload, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import PedidoForm from '@/components/PedidoForm';
import PedidosList from '@/components/PedidosList';
import ExcelUpload from '@/components/ExcelUpload';
import { salvarPedido } from '@/lib/pedidoService';


const Pedidos = () => {
  const [showForm, setShowForm] = useState(false);
  const [showExcelUpload, setShowExcelUpload] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');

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
  
  
  const handleExcelUpload = (file) => {
    toast({
      title: "Upload realizado!",
      description: `Arquivo ${file.name} processado com sucesso.`,
    });
    setShowExcelUpload(false);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Pedidos de Inspeção</h1>
          <p className="text-gray-300 mt-1">Gerencie todos os pedidos de inspeção</p>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto">
          <Button
            onClick={() => setShowExcelUpload(true)}
            className="flex-1 sm:flex-none bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
          >
            <Upload className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Importar Excel</span>
            <span className="sm:hidden">Importar</span>
          </Button>
          <Button
            onClick={() => setShowForm(true)}
            className="flex-1 sm:flex-none bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Pedido
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/20"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por cliente, endereço..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="flex-1 px-4 py-3 bg-blue-500 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="todos">Todos</option>
              <option value="pendente">Pendente</option>
              <option value="agendado">Agendado</option>
              <option value="em_andamento">Em Andamento</option>
              <option value="concluido">Concluído</option>
            </select>
            <Button variant="outline" size="icon" className="border-white/20 text-white hover:bg-white/10">
              <Filter className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="border-white/20 text-white hover:bg-white/10">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Pedidos List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <PedidosList searchTerm={searchTerm} filterStatus={filterStatus} />
      </motion.div>

      {/* Modals */}
      {showForm && (
        <PedidoForm 
          onClose={() => setShowForm(false)}
          onSubmit={handleSubmit}
        />
      )}

      {showExcelUpload && (
        <ExcelUpload
          onClose={() => setShowExcelUpload(false)}
          onUpload={handleExcelUpload}
        />
      )}
    </div>
  );
};

export default Pedidos;