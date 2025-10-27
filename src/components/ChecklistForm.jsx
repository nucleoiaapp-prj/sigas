import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Camera, Save, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import PhotoCapture from '@/components/PhotoCapture';

const ChecklistForm = ({ os, onClose, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPhotoCapture, setShowPhotoCapture] = useState(false);
  const [currentPhotoItem, setCurrentPhotoItem] = useState(null);
  const [checklistData, setChecklistData] = useState({});
  const [photos, setPhotos] = useState({});

  const checklistItems = [
    {
      id: 1,
      category: 'Instalações',
      items: [
        { id: '1.1', text: 'Verificar estado das tubulações', required: true, photoRequired: true },
        { id: '1.2', text: 'Inspeção de conexões e juntas', required: true, photoRequired: true },
        { id: '1.3', text: 'Verificar válvulas de segurança', required: true, photoRequired: false },
        { id: '1.4', text: 'Teste de pressão do sistema', required: true, photoRequired: false }
      ]
    },
    {
      id: 2,
      category: 'Vazamentos',
      items: [
        { id: '2.1', text: 'Aplicação de solução detectora', required: true, photoRequired: true },
        { id: '2.2', text: 'Verificação com detector eletrônico', required: true, photoRequired: false },
        { id: '2.3', text: 'Inspeção visual de pontos críticos', required: true, photoRequired: true },
        { id: '2.4', text: 'Documentação de vazamentos', required: false, photoRequired: true }
      ]
    },
    {
      id: 3,
      category: 'Segurança',
      items: [
        { id: '3.1', text: 'Verificar ventilação adequada', required: true, photoRequired: true },
        { id: '3.2', text: 'Inspeção de detectores de gás', required: true, photoRequired: false },
        { id: '3.3', text: 'Verificar sinalização de segurança', required: true, photoRequired: true },
        { id: '3.4', text: 'Teste de alarmes', required: false, photoRequired: false }
      ]
    },
    {
      id: 4,
      category: 'Finalização',
      items: [
        { id: '4.1', text: 'Registro de não conformidades', required: true, photoRequired: false },
        { id: '4.2', text: 'Recomendações de correção', required: false, photoRequired: false },
        { id: '4.3', text: 'Assinatura do responsável local', required: true, photoRequired: false },
        { id: '4.4', text: 'Foto geral da instalação', required: true, photoRequired: true }
      ]
    }
  ];

  const handleItemChange = (itemId, value) => {
    setChecklistData(prev => ({
      ...prev,
      [itemId]: value
    }));
  };

  const handlePhotoCapture = (itemId) => {
    setCurrentPhotoItem(itemId);
    setShowPhotoCapture(true);
  };

  const handlePhotoSave = (photoData) => {
    setPhotos(prev => ({
      ...prev,
      [currentPhotoItem]: photoData
    }));
    setShowPhotoCapture(false);
    setCurrentPhotoItem(null);
    toast({
      title: "Foto capturada!",
      description: "Foto anexada ao item do checklist.",
    });
  };

  const handleSaveDraft = () => {
    toast({
      title: "Rascunho salvo!",
      description: "Progresso da inspeção foi salvo.",
    });
  };

  const handleSubmitChecklist = () => {
    const requiredItems = checklistItems.flatMap(category => 
      category.items.filter(item => item.required)
    );
    
    const missingItems = requiredItems.filter(item => !checklistData[item.id]);
    
    if (missingItems.length > 0) {
      toast({
        title: "Itens obrigatórios pendentes",
        description: `${missingItems.length} itens obrigatórios não foram preenchidos.`,
        variant: "destructive"
      });
      return;
    }

    onSubmit({
      osId: os.id,
      checklist: checklistData,
      photos: photos,
      timestamp: new Date().toISOString()
    });
  };

  const currentCategory = checklistItems[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-900 sm:bg-black/50 sm:backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-slate-900 sm:bg-white/10 sm:backdrop-blur-xl rounded-none sm:rounded-2xl p-4 sm:p-6 border-0 sm:border sm:border-white/20 w-full h-full sm:w-full sm:max-w-4xl sm:max-h-[90vh] flex flex-col"
      >
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Checklist de Inspeção</h2>
            <p className="text-gray-300 text-sm">{os.id} - {os.cliente}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress */}
        <div className="mb-4 shrink-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white text-sm">Progresso</span>
            <span className="text-gray-300 text-sm">
              {currentStep + 1} de {checklistItems.length}
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / checklistItems.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Category Navigation */}
        <div className="mb-4 shrink-0">
          <div className="relative">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {checklistItems.map((category, index) => (
                <button
                  key={category.id}
                  onClick={() => setCurrentStep(index)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    currentStep === index
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {category.category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Current Category */}
        <div className="bg-white/5 rounded-xl p-4 sm:p-6 mb-4 overflow-y-auto flex-1">
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">
            {currentCategory.category}
          </h3>

          <div className="space-y-4">
            {currentCategory.items.map((item) => (
              <div key={item.id} className="bg-white/5 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-3 gap-3">
                  <div className="flex-1">
                    <div className="flex items-center flex-wrap gap-x-2 mb-2">
                      <span className="text-blue-400 font-medium">{item.id}</span>
                      {item.required && (
                        <span className="text-red-400 text-xs font-semibold">OBRIGATÓRIO</span>
                      )}
                      {item.photoRequired && (
                        <span className="text-orange-400 text-xs font-semibold">FOTO</span>
                      )}
                    </div>
                    <p className="text-white text-sm sm:text-base">{item.text}</p>
                  </div>
                  
                  {item.photoRequired && (
                    <Button
                      onClick={() => handlePhotoCapture(item.id)}
                      size="sm"
                      variant="outline"
                      className={`shrink-0 border-white/20 text-white hover:bg-white/10 ${
                        photos[item.id] ? 'bg-green-500/20 border-green-500/40' : ''
                      }`}
                    >
                      <Camera className="w-4 h-4 mr-1" />
                      {photos[item.id] ? 'Foto OK' : 'Foto'}
                    </Button>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name={item.id}
                        value="conforme"
                        checked={checklistData[item.id] === 'conforme'}
                        onChange={(e) => handleItemChange(item.id, e.target.value)}
                        className="w-4 h-4 mr-2"
                      />
                      <span className="text-green-400 text-sm">Conforme</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name={item.id}
                        value="nao_conforme"
                        checked={checklistData[item.id] === 'nao_conforme'}
                        onChange={(e) => handleItemChange(item.id, e.target.value)}
                        className="w-4 h-4 mr-2"
                      />
                      <span className="text-red-400 text-sm">Não Conforme</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name={item.id}
                        value="nao_aplicavel"
                        checked={checklistData[item.id] === 'nao_aplicavel'}
                        onChange={(e) => handleItemChange(item.id, e.target.value)}
                        className="w-4 h-4 mr-2"
                      />
                      <span className="text-gray-400 text-sm">N/A</span>
                    </label>
                  </div>

                  {checklistData[item.id] === 'nao_conforme' && (
                    <textarea
                      placeholder="Descreva a não conformidade..."
                      className="w-full mt-2 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                      rows={2}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center shrink-0">
          <Button
            onClick={handleSaveDraft}
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10"
          >
            <Save className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">Salvar</span>
          </Button>

          <div className="flex items-center space-x-2">
            <Button
              onClick={() => setCurrentStep(currentStep - 1)}
              variant="outline"
              size="icon"
              className="border-white/20 text-white hover:bg-white/10"
              disabled={currentStep === 0}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            {currentStep < checklistItems.length - 1 ? (
              <Button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
              >
                Próximo <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmitChecklist}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Finalizar
              </Button>
            )}
          </div>
        </div>
      </motion.div>

      {showPhotoCapture && (
        <PhotoCapture
          onClose={() => setShowPhotoCapture(false)}
          onSave={handlePhotoSave}
          itemId={currentPhotoItem}
        />
      )}
    </div>
  );
};

export default ChecklistForm;