import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, LogIn, User, Shield, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha email e senha.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);

    try {
      await login(email, password);
      toast({
        title: "Login bem-sucedido!",
        description: "Bem-vindo de volta!",
      });
      navigate('/');
    } catch (error) {
      toast({
        title: "Erro no login",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail, demoPassword) => {
    setIsLoading(true);
    try {
      await login(demoEmail, demoPassword);
      toast({
        title: "Login de demonstração!",
        description: `Bem-vindo, ${demoEmail.split('@')[0]}!`,
      });
      navigate('/');
    } catch (error) {
      toast({
        title: "Erro no login de demonstração",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Inspeção Gás</h1>
          <p className="text-gray-300 mt-2">Acesse sua conta para continuar</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-300 block mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-300 block mb-2">Senha</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Sua senha"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <a href="#" className="text-sm text-blue-400 hover:underline" onClick={(e) => { e.preventDefault(); toast({ title: "Funcionalidade não implementada."})}}>Esqueceu a senha?</a>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 rounded-xl text-base"
            disabled={isLoading}
          >
            {isLoading ? 'Entrando...' : (
              <>
                <LogIn className="w-5 h-5 mr-2" />
                Entrar
              </>
            )}
          </Button>
        </form>

        <div className="mt-8">
          <div className="relative">
              <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-slate-900 text-gray-400 rounded-full">Ou entre em modo demonstração</span>
              </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3">
              <Button
                  onClick={() => handleDemoLogin('admin@email.com', 'admin')}
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10 justify-start"
                  disabled={isLoading}
              >
                  <Shield className="w-5 h-5 mr-3 text-purple-400" />
                  Entrar como Administrador
              </Button>
              <Button
                  onClick={() => handleDemoLogin('tecnico@email.com', 'tecnico')}
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10 justify-start"
                  disabled={isLoading}
              >
                  <Wrench className="w-5 h-5 mr-3 text-orange-400" />
                  Entrar como Técnico
              </Button>
              <Button
                  onClick={() => handleDemoLogin('atendente@email.com', 'atendente')}
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10 justify-start"
                  disabled={isLoading}
              >
                  <User className="w-5 h-5 mr-3 text-blue-400" />
                  Entrar como Atendente
              </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;