
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const ConfigTabs = ({ activeTab }) => {
  const handleSave = (section) => {
    toast({
      title: "Configurações salvas!",
      description: `As configurações da seção ${section} foram salvas com sucesso.`,
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'geral':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-white">Informações da Empresa</h3>
              <p className="text-sm text-gray-400">Dados da sua empresa para relatórios e certificados.</p>
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Nome da Empresa" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input type="text" placeholder="CNPJ" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <textarea placeholder="Endereço" rows="3" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            <Button onClick={() => handleSave('Geral')} className="bg-gradient-to-r from-blue-500 to-blue-600">Salvar</Button>
          </div>
        );
      case 'usuarios':
        return (
          <div>
            <h3 className="text-lg font-medium text-white">Gerenciamento de Usuários</h3>
            <p className="text-sm text-gray-400">Adicione, remova e edite permissões de usuários.</p>
            <p className="text-gray-300 mt-4">🚧 Funcionalidade em desenvolvimento.</p>
          </div>
        );
      case 'normas':
        return (
          <div>
            <h3 className="text-lg font-medium text-white">Normas e Checklists</h3>
            <p className="text-sm text-gray-400">Configure as normas e os checklists associados.</p>
            <p className="text-gray-300 mt-4">🚧 Funcionalidade em desenvolvimento.</p>
          </div>
        );
      case 'seguranca':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-white">Segurança</h3>
              <p className="text-sm text-gray-400">Políticas de senha, MFA e retenção de dados.</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white/5 p-4 rounded-lg">
                <span className="text-white">Exigir autenticação de dois fatores (MFA) para administradores</span>
                <Button variant="outline" className="border-white/20 text-white">Ativar</Button>
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Política de Retenção de Dados (anos)</label>
                <input type="number" defaultValue="6" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <Button onClick={() => handleSave('Segurança')} className="bg-gradient-to-r from-blue-500 to-blue-600">Salvar</Button>
          </div>
        );
      case 'backup':
        return (
          <div>
            <h3 className="text-lg font-medium text-white">Backup e Armazenamento</h3>
            <p className="text-sm text-gray-400">Configure a rotina de backups e o local de armazenamento.</p>
            <p className="text-gray-300 mt-4">🚧 Funcionalidade em desenvolvimento.</p>
          </div>
        );
      case 'notificacoes':
        return (
          <div>
            <h3 className="text-lg font-medium text-white">Notificações</h3>
            <p className="text-sm text-gray-400">Configure templates de e-mail, SMS e WhatsApp.</p>
            <p className="text-gray-300 mt-4">🚧 Funcionalidade em desenvolvimento.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      key={activeTab}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {renderContent()}
    </motion.div>
  );
};

export default ConfigTabs;
