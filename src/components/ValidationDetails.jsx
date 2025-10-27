
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, XCircle, MessageSquare, Download, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const ValidationDetails = ({ validation, onClose }) => {
  const [comment, setComment] = useState('');

  const handleAction = (action) => {
    toast({
      title: `Inspeção ${action === 'approve' ? 'Aprovada' : 'Rejeitada'}!`,
      description: `A OS ${validation.osId} foi marcada como ${action === 'approve' ? 'aprovada' : 'rejeitada'}.`,
    });
    onClose();
  };

  const handleDownloadReport = () => {
    toast({
      title: "🚧 Esta funcionalidade não está implementada ainda—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const handleViewPhotos = () => {
    toast({
      title: "🚧 Esta funcionalidade não está implementada ainda—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 w-full max-w-3xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Revisão de Inspeção</h2>
            <p className="text-gray-300">{validation.osId} - {validation.cliente}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Summary */}
          <div className="bg-white/5 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-1">Técnico</label>
              <p className="text-white">{validation.tecnico}</p>
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-1">Data Conclusão</label>
              <p className="text-white">{new Date(validation.dataConclusao).toLocaleDateString()}</p>
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-1">Resultado</label>
              <span className={`px-2 py-1 rounded-full text-xs ${
                validation.resultado === 'Apto' ? 'bg-green-500/20 text-green-300' :
                validation.resultado === 'Apto com restrições' ? 'bg-yellow-500/20 text-yellow-300' :
                'bg-red-500/20 text-red-300'
              }`}>
                {validation.resultado}
              </span>
            </div>
          </div>

          {/* Checklist Review */}
          <div className="bg-white/5 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-3">Revisão do Checklist</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center p-2 rounded-lg bg-white/5">
                <span className="text-white">1.1 - Verificar estado das tubulações</span>
                <span className="text-green-400">Conforme</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-white/5">
                <span className="text-white">2.1 - Aplicação de solução detectora</span>
                <span className="text-green-400">Conforme</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-white/5">
                <span className="text-white">3.1 - Verificar ventilação adequada</span>
                <span className="text-yellow-400">Não Conforme</span>
              </div>
              <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <p className="text-yellow-300"><strong>Observação:</strong> Ventilação parcialmente obstruída. Recomendar limpeza.</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <Button
              onClick={handleDownloadReport}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar Relatório
            </Button>
            <Button
              onClick={handleViewPhotos}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
            >
              <Camera className="w-4 h-4 mr-2" />
              Ver Fotos (5)
            </Button>
          </div>

          {/* Validation Form */}
          <div className="bg-white/5 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-3">Parecer Técnico</h4>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Adicionar comentários ou justificativa para rejeição..."
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              onClick={onClose}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
            >
              Fechar
            </Button>
            <Button
              onClick={() => handleAction('reject')}
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Rejeitar
            </Button>
            <Button
              onClick={() => handleAction('approve')}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Aprovar
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ValidationDetails;
