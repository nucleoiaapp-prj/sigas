
import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Play, MapPin, Calendar, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const OSList = ({ searchTerm, filterStatus, onViewOS, onStartInspection }) => {
  const ordens = [
    {
      id: 'OS-2024-001',
      pedidoId: 'PED-2024-001',
      cliente: 'Condomínio Solar',
      tipo: 'Residencial',
      endereco: 'Rua das Flores, 123 - Centro',
      tecnico: 'João Silva',
      status: 'agendada',
      dataAgendamento: '2024-01-16',
      horaAgendamento: '09:00',
      norma: 'Norma 48',
      prioridade: 'alta'
    },
    {
      id: 'OS-2024-002',
      pedidoId: 'PED-2024-002',
      cliente: 'Empresa ABC Ltda',
      tipo: 'Comercial',
      endereco: 'Av. Principal, 456 - Empresarial',
      tecnico: 'Maria Santos',
      status: 'em_andamento',
      dataAgendamento: '2024-01-16',
      horaAgendamento: '14:00',
      norma: 'Norma 113',
      prioridade: 'normal'
    },
    {
      id: 'OS-2024-003',
      pedidoId: 'PED-2024-003',
      cliente: 'Edifício Central',
      tipo: 'Residencial',
      endereco: 'Rua do Centro, 789 - Vila Nova',
      tecnico: 'Carlos Lima',
      status: 'concluida',
      dataAgendamento: '2024-01-15',
      horaAgendamento: '16:30',
      norma: 'Norma 48',
      prioridade: 'normal'
    },
    {
      id: 'OS-2024-004',
      pedidoId: 'PED-2024-004',
      cliente: 'Indústria XYZ',
      tipo: 'Industrial',
      endereco: 'Distrito Industrial, 321',
      tecnico: 'Ana Costa',
      status: 'validacao',
      dataAgendamento: '2024-01-15',
      horaAgendamento: '10:00',
      norma: 'Norma 113',
      prioridade: 'baixa'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      agendada: 'bg-blue-500/20 text-blue-300',
      em_andamento: 'bg-purple-500/20 text-purple-300',
      concluida: 'bg-green-500/20 text-green-300',
      validacao: 'bg-orange-500/20 text-orange-300',
      aprovada: 'bg-emerald-500/20 text-emerald-300'
    };
    return colors[status] || 'bg-gray-500/20 text-gray-300';
  };

  const filteredOrdens = ordens.filter(ordem => {
    const matchesSearch = searchTerm === '' || 
      ordem.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ordem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ordem.tecnico.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'todos' || ordem.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden">
      <div className="p-6 border-b border-white/20">
        <h3 className="text-xl font-semibold text-white">
          Ordens de Serviço ({filteredOrdens.length})
        </h3>
      </div>

      <div className="divide-y divide-white/10">
        {filteredOrdens.map((ordem, index) => (
          <motion.div
            key={ordem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 hover:bg-white/5 transition-colors duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-blue-400 font-medium">{ordem.id}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(ordem.status)}`}>
                    {ordem.status.replace('_', ' ').toUpperCase()}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs bg-gray-500/20 text-gray-300">
                    {ordem.norma}
                  </span>
                </div>

                <h4 className="text-white font-semibold text-lg mb-2">{ordem.cliente}</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {ordem.endereco}
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-2" />
                      {ordem.tecnico}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(ordem.dataAgendamento).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {ordem.horaAgendamento}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <Button
                  onClick={() => onViewOS(ordem)}
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Eye className="w-4 h-4" />
                </Button>
                {(ordem.status === 'agendada' || ordem.status === 'em_andamento') && (
                  <Button
                    onClick={() => onStartInspection(ordem)}
                    size="sm"
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                  >
                    <Play className="w-4 h-4 mr-1" />
                    {ordem.status === 'agendada' ? 'Iniciar' : 'Continuar'}
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredOrdens.length === 0 && (
        <div className="p-12 text-center">
          <p className="text-gray-400">Nenhuma ordem de serviço encontrada com os filtros aplicados.</p>
        </div>
      )}
    </div>
  );
};

export default OSList;
