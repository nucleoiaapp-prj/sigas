
import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Clock, User, Calendar, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ValidationList = ({ searchTerm, filterStatus, onSelectValidation }) => {
  const validations = [
    {
      id: 'VAL-001',
      osId: 'OS-2024-003',
      cliente: 'Edifício Central',
      tecnico: 'Carlos Lima',
      dataConclusao: '2024-01-15',
      resultado: 'Apto',
      status: 'pendente'
    },
    {
      id: 'VAL-002',
      osId: 'OS-2024-004',
      cliente: 'Indústria XYZ',
      tecnico: 'Ana Costa',
      dataConclusao: '2024-01-15',
      resultado: 'Apto com restrições',
      status: 'pendente'
    },
    {
      id: 'VAL-003',
      osId: 'OS-2024-001',
      cliente: 'Condomínio Solar',
      tecnico: 'João Silva',
      dataConclusao: '2024-01-14',
      resultado: 'Apto',
      status: 'aprovada'
    },
    {
      id: 'VAL-004',
      osId: 'OS-2024-005',
      cliente: 'Residencial Park',
      tecnico: 'João Silva',
      dataConclusao: '2024-01-13',
      resultado: 'Não apto',
      status: 'rejeitada'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      pendente: 'bg-orange-500/20 text-orange-300',
      aprovada: 'bg-green-500/20 text-green-300',
      rejeitada: 'bg-red-500/20 text-red-300',
      contestacao: 'bg-yellow-500/20 text-yellow-300'
    };
    return colors[status] || 'bg-gray-500/20 text-gray-300';
  };

  const getResultColor = (resultado) => {
    const colors = {
      'Apto': 'bg-green-500/20 text-green-300',
      'Apto com restrições': 'bg-yellow-500/20 text-yellow-300',
      'Não apto': 'bg-red-500/20 text-red-300'
    };
    return colors[resultado] || 'bg-gray-500/20 text-gray-300';
  };

  const filteredValidations = validations.filter(validation => {
    const matchesSearch = searchTerm === '' || 
      validation.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      validation.osId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      validation.tecnico.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'todos' || validation.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden">
      <div className="p-6 border-b border-white/20">
        <h3 className="text-xl font-semibold text-white">
          Fila de Validação ({filteredValidations.length})
        </h3>
      </div>

      <div className="divide-y divide-white/10">
        {filteredValidations.map((validation, index) => (
          <motion.div
            key={validation.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 hover:bg-white/5 transition-colors duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-blue-400 font-medium">{validation.osId}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(validation.status)}`}>
                    {validation.status.toUpperCase()}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getResultColor(validation.resultado)}`}>
                    {validation.resultado}
                  </span>
                </div>

                <h4 className="text-white font-semibold text-lg mb-2">{validation.cliente}</h4>
                
                <div className="flex items-center space-x-6 text-sm text-gray-300">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    {validation.tecnico}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Concluído em {new Date(validation.dataConclusao).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <Button
                  onClick={() => onSelectValidation(validation)}
                  size="sm"
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Revisar
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredValidations.length === 0 && (
        <div className="p-12 text-center">
          <p className="text-gray-400">Nenhuma inspeção para validação com os filtros aplicados.</p>
        </div>
      )}
    </div>
  );
};

export default ValidationList;
