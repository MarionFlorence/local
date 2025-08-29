import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Heart, Mail, Lock, User, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useToast } from '../hooks/use-toast';

const AuthModal = ({ onClose }) => {
  const { login, register, isLoading } = useAuth();
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { toast } = useToast();

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [activeTab, setActiveTab] = useState('login');

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast({
        title: t('error'),
        description: 'Please fill in all fields',
        variant: 'destructive'
      });
      return;
    }

    await login(loginData.email, loginData.password);
    toast({
      title: t('success'),
      description: 'Welcome back!',
    });
    onClose();
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!registerData.name || !registerData.email || !registerData.password) {
      toast({
        title: t('error'),
        description: 'Please fill in all fields',
        variant: 'destructive'
      });
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      toast({
        title: t('error'),
        description: 'Passwords do not match',
        variant: 'destructive'
      });
      return;
    }

    await register(registerData.name, registerData.email, registerData.password);
    toast({
      title: t('success'),
      description: 'Account created successfully!',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md bg-white/40 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl">
        <CardHeader className="text-center pb-2">
          <div className="w-16 h-16 bg-white/30 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/40">
            <Heart className="h-8 w-8 text-gray-600" />
          </div>
          <CardTitle className="text-3xl font-extralight text-gray-800">
            WishShare
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-8 p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-1">
              <TabsTrigger 
                value="login"
                className="data-[state=active]:bg-white/30 data-[state=active]:text-gray-800 text-gray-600 font-light rounded-xl"
              >
                {t('login')}
              </TabsTrigger>
              <TabsTrigger 
                value="register"
                className="data-[state=active]:bg-white/30 data-[state=active]:text-gray-800 text-gray-600 font-light rounded-xl"
              >
                {t('register')}
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="login-email" className="text-gray-700 font-light">{t('email')}</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-4 h-4 w-4 text-gray-500" />
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="john@example.com"
                      className="pl-12 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl h-12 text-gray-700 placeholder-gray-500 focus:bg-white/30"
                      value={loginData.email}
                      onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      disabled={isLoading}
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="login-password" className="text-gray-700 font-light">{t('password')}</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 h-4 w-4 text-gray-500" />
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-12 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl h-12 text-gray-700 placeholder-gray-500 focus:bg-white/30"
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      disabled={isLoading}
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-white/30 backdrop-blur-xl border border-white/40 text-gray-700 hover:bg-white/40 h-12 rounded-2xl font-light transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t('loading')}
                    </>
                  ) : (
                    t('signIn')
                  )}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="register" className="space-y-6">
              <form onSubmit={handleRegister} className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="register-name" className="text-gray-700 font-light">{t('fullName')}</Label>
                  <div className="relative">
                    <User className="absolute left-4 top-4 h-4 w-4 text-gray-500" />
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="John Doe"
                      className="pl-12 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl h-12 text-gray-700 placeholder-gray-500 focus:bg-white/30"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                      disabled={isLoading}
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="register-email" className="text-gray-700 font-light">{t('email')}</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-4 h-4 w-4 text-gray-500" />
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="john@example.com"
                      className="pl-12 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl h-12 text-gray-700 placeholder-gray-500 focus:bg-white/30"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                      disabled={isLoading}
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="register-password" className="text-gray-700 font-light">{t('password')}</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 h-4 w-4 text-gray-500" />
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-12 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl h-12 text-gray-700 placeholder-gray-500 focus:bg-white/30"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                      disabled={isLoading}
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="register-confirm-password" className="text-gray-700 font-light">{t('confirmPassword')}</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 h-4 w-4 text-gray-500" />
                    <Input
                      id="register-confirm-password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-12 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl h-12 text-gray-700 placeholder-gray-500 focus:bg-white/30"
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                      disabled={isLoading}
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-white/30 backdrop-blur-xl border border-white/40 text-gray-700 hover:bg-white/40 h-12 rounded-2xl font-light transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t('loading')}
                    </>
                  ) : (
                    t('signUp')
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          
          <div className="text-center">
            <Button 
              variant="ghost" 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 font-light hover:bg-white/20 rounded-xl"
            >
              {t('cancel')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthModal;