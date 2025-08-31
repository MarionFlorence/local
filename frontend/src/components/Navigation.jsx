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
import SubscriptionManager from './SubscriptionManager';

const Navigation = ({ activeView, onViewChange }) => {
  const { user, logout } = useAuth();
  const { subscription, updateSubscription } = useSubscription();
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { isDarkMode } = useTheme();
  const [showSubscriptionManager, setShowSubscriptionManager] = useState(false);

  const getSubscriptionIcon = () => {
    switch (subscription.plan) {
      case 'pro':
        return <Crown className="h-3 w-3" />;
      case 'magician':
        return <Sparkles className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const getSubscriptionColor = () => {
    switch (subscription.plan) {
      case 'pro':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black';
      case 'magician':
        return 'bg-gradient-to-r from-purple-500 to-pink-600 text-white';
      default:
        return isDarkMode ? 'bg-gray-500/20 text-gray-400' : 'bg-gray-100 text-gray-600';
    }
  };

  const navItems = [
    { id: 'dashboard', icon: Home, labelKey: 'dashboard' },
    { id: 'analytics', icon: BarChart3, labelKey: 'analytics' },
    { id: 'chat', icon: MessageCircle, labelKey: 'chat' },
  ];

  return (
    <nav className={`backdrop-blur-lg sticky top-0 z-50 transition-all duration-500 border-b ${
      isDarkMode 
        ? 'bg-black/10 border-white/10' 
        : 'bg-white/30 border-blue-200/30'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-pink-500 to-violet-600' 
                : 'bg-gradient-to-br from-blue-500 to-indigo-600'
            }`}>
              <Heart className="h-5 w-5 text-white" />
            </div>
            <span className={`text-xl font-light transition-all duration-500 ${
              isDarkMode ? 'text-white' : 'text-slate-800'
            }`}>
              WishShare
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
                    ? isDarkMode
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black shadow-lg'
                      : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black shadow-lg'
                    : isDarkMode
                      ? 'text-gray-300 hover:text-white hover:bg-white/20'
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
              className={`relative rounded-full ${
                isDarkMode 
                  ? 'text-gray-400 hover:text-white hover:bg-white/20' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs bg-red-500 text-white flex items-center justify-center">
                2
              </Badge>
            </Button>

            {/* Theme & Language */}
            <ThemeToggle />
            <LanguageSwitcher />

            {/* Subscription Badge & Upgrade */}
            {subscription.plan === 'free' && (
              <Button
                onClick={() => setShowSubscriptionManager(true)}
                className={`gap-2 px-4 py-2 rounded-full font-light border-0 shadow-lg transition-all duration-500 transform hover:scale-105 ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
                }`}
              >
                <Crown className="h-4 w-4" />
                <span className="hidden sm:inline">Upgrade</span>
              </Button>
            )}

            {subscription.plan !== 'free' && (
              <Badge className={`gap-1 px-3 py-1 font-light ${getSubscriptionColor()}`}>
                {getSubscriptionIcon()}
                <span className="hidden sm:inline">
                  {subscription.plan === 'pro' ? 'Pro' : 'Magician'}
                </span>
              </Badge>
            )}
            
            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="p-0 rounded-full hover:scale-105 transition-all duration-300">
                  <Avatar className={`h-8 w-8 rounded-full border-2 ${
                    isDarkMode ? 'border-white/30' : 'border-blue-200/50'
                  }`}>
                    <AvatarImage 
                      src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}&backgroundColor=b6e3f4,c0aede,d1d4f9`} 
                      alt={user?.name} 
                    />
                    <AvatarFallback className={`font-light text-white ${
                      isDarkMode 
                        ? 'bg-gradient-to-br from-pink-500 to-violet-600' 
                        : 'bg-gradient-to-br from-blue-500 to-indigo-600'
                    }`}>
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent 
                className={`w-56 backdrop-blur-lg border rounded-2xl shadow-xl ${
                  isDarkMode 
                    ? 'bg-black/20 border-white/20' 
                    : 'bg-white/40 border-blue-200/50'
                }`}
                align="end" 
                forceMount
              >
                <div className="flex flex-col space-y-1 p-4">
                  <p className={`text-sm font-medium leading-none ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {user?.name}
                  </p>
                  <p className={`text-xs leading-none ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    {user?.email}
                  </p>
                </div>
                
                <DropdownMenuSeparator className={`${
                  isDarkMode ? 'bg-white/20' : 'bg-blue-200/30'
                }`} />
                
                <DropdownMenuItem 
                  onClick={() => onViewChange('profile')}
                  className={`gap-3 font-light rounded-xl m-1 transition-colors ${
                    isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-white/20' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  <User className="h-4 w-4" />
                  {t('profile')}
                </DropdownMenuItem>

                <DropdownMenuItem 
                  onClick={() => setShowSubscriptionManager(true)}
                  className={`gap-3 font-light rounded-xl m-1 transition-colors ${
                    isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-white/20' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  <Crown className="h-4 w-4" />
                  Subscription
                </DropdownMenuItem>
                
                <DropdownMenuItem className={`gap-3 font-light rounded-xl m-1 transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:text-white hover:bg-white/20' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}>
                  <Settings className="h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                
                <DropdownMenuSeparator className={`${
                  isDarkMode ? 'bg-white/20' : 'bg-blue-200/30'
                }`} />
                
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
                  ? isDarkMode
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black'
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black'
                  : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-white/20'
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