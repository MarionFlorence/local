import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Heart, Home, BarChart3, MessageCircle, User, LogOut, Settings, Bell, Crown, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSubscription } from '../contexts/SubscriptionContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import { SoundToggle } from './SoundSystem';
import SubscriptionManager from './SubscriptionManager';

const Navigation = ({ activeView, onViewChange }) => {
  const { user, logout } = useAuth();
  const { subscription, updateSubscription } = useSubscription();
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { theme, isSakuraMode } = useTheme();
  const [showSubscriptionManager, setShowSubscriptionManager] = useState(false);

  const getSubscriptionIcon = () => {
    switch (subscription.plan) {
      case 'magician':
        return <Sparkles className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const getSubscriptionColor = () => {
    switch (subscription.plan) {
      case 'magician':
        return 'bg-gradient-to-r from-purple-500 to-pink-600 text-white';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const navItems = [
    { id: 'dashboard', icon: Home, labelKey: 'dashboard' },
    { id: 'analytics', icon: BarChart3, labelKey: 'analytics' },
    { id: 'chat', icon: MessageCircle, labelKey: 'chat' },
  ];

  return (
    <nav className="backdrop-blur-lg sticky top-0 z-50 transition-all duration-500 border-b bg-white/30 border-white/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl relative overflow-hidden bg-gradient-to-b from-pink-300 via-pink-400 to-orange-400">
              {/* Soft inner glow effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-pink-200/60 via-pink-300/40 to-orange-300/60 rounded-full blur-sm"></div>
              {/* Moon crescent - white cutout style */}
              <div className="relative z-10 w-5 h-5 rounded-full bg-white/90 relative overflow-hidden">
                <div className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-gradient-to-b from-pink-400 to-orange-400"></div>
              </div>
            </div>
            <span className="text-xl font-light transition-all duration-500 text-black">
              MOON dreamlist
            </span>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeView === item.id ? 'default' : 'ghost'}
                onClick={() => onViewChange(item.id)}
                className={`relative gap-2 rounded-full font-light transition-all duration-500 transform hover:scale-105 ${
                  activeView === item.id
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black shadow-lg'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden lg:inline">{t(item.labelKey)}</span>
              </Button>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              className="relative rounded-full text-slate-500 hover:text-slate-900 hover:bg-white/50"
            >
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs bg-red-500 text-white flex items-center justify-center">
                2
              </Badge>
            </Button>

            {/* Theme & Language */}
            {/* Theme and Sound Controls */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              {/* Temporary simple sound button for testing */}
              <Button
                variant="outline"
                size="sm"
                className="rounded-full backdrop-blur-lg shadow-lg transition-all duration-300 border-0 bg-white/20 hover:bg-white/30"
                onClick={() => console.log('Sound button clicked')}
              >
                🔊
                <span className="hidden sm:inline ml-2 text-sm">Звук</span>
              </Button>
            </div>
            <LanguageSwitcher />

            {/* Subscription Badge & Upgrade */}
            {subscription.plan === 'free' && (
              <Button
                onClick={() => setShowSubscriptionManager(true)}
                className="gap-2 px-4 py-2 rounded-full font-light border-0 shadow-lg transition-all duration-500 transform hover:scale-105 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black"
              >
                <Crown className="h-4 w-4" />
                <span className="hidden sm:inline">{t('upgrade')}</span>
              </Button>
            )}

            {subscription.plan !== 'free' && (
              <Badge className={`gap-1 px-3 py-1 font-light ${getSubscriptionColor()}`}>
                {getSubscriptionIcon()}
                <span className="hidden sm:inline">
                  {subscription.plan === 'magician' ? 'Magician' : 'Free'}
                </span>
              </Badge>
            )}
            
            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="p-0 rounded-full hover:scale-105 transition-all duration-300">
                  <Avatar className="h-8 w-8 rounded-full border-2 border-blue-200/50">
                    <AvatarImage 
                      src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}&backgroundColor=b6e3f4,c0aede,d1d4f9`} 
                      alt={user?.name} 
                    />
                    <AvatarFallback className="font-light text-white bg-gradient-to-br from-blue-500 to-indigo-600">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent 
                className="w-56 backdrop-blur-lg border rounded-2xl shadow-xl bg-white/40 border-blue-200/50"
                align="end" 
                forceMount
              >
                <div className="flex flex-col space-y-1 p-4">
                  <p className="text-sm font-medium leading-none text-slate-900">
                    {user?.name}
                  </p>
                  <p className="text-xs leading-none text-slate-600">
                    {user?.email}
                  </p>
                </div>
                
                <DropdownMenuSeparator className="bg-blue-200/30" />
                
                <DropdownMenuItem 
                  onClick={() => onViewChange('profile')}
                  className="gap-3 font-light rounded-xl m-1 transition-colors text-slate-600 hover:text-slate-900 hover:bg-white/50"
                >
                  <User className="h-4 w-4" />
                  {t('profile')}
                </DropdownMenuItem>

                <DropdownMenuItem 
                  onClick={() => setShowSubscriptionManager(true)}
                  className="gap-3 font-light rounded-xl m-1 transition-colors text-slate-600 hover:text-slate-900 hover:bg-white/50"
                >
                  <Crown className="h-4 w-4" />
                  Subscription
                </DropdownMenuItem>
                
                <DropdownMenuItem className="gap-3 font-light rounded-xl m-1 transition-colors text-slate-600 hover:text-slate-900 hover:bg-white/50">
                  <Settings className="h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                
                <DropdownMenuSeparator className="bg-blue-200/30" />
                
                <DropdownMenuItem 
                  onClick={logout}
                  className="gap-3 font-light text-red-400 focus:text-red-300 hover:bg-red-500/10 rounded-xl m-1"
                >
                  <LogOut className="h-4 w-4" />
                  {t('logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex justify-around">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant={activeView === item.id ? 'default' : 'ghost'}
              onClick={() => onViewChange(item.id)}
              className={`relative flex-col gap-1 h-auto py-2 px-3 rounded-xl font-light ${
                activeView === item.id
                  ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <item.icon className="h-4 w-4" />
              <span className="text-xs">{t(item.labelKey)}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Subscription Manager Modal */}
      <SubscriptionManager
        isOpen={showSubscriptionManager}
        onClose={() => setShowSubscriptionManager(false)}
        currentPlan={subscription.plan}
        onUpgrade={updateSubscription}
      />
    </nav>
  );
};

export default Navigation;