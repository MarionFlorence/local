import React from 'react';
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
import { Heart, Home, BarChart3, MessageCircle, User, LogOut, Settings, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

const Navigation = ({ activeView, onViewChange }) => {
  const { user, logout } = useAuth();
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { isDarkMode } = useTheme();

  const navItems = [
    { id: 'dashboard', icon: Home, labelKey: 'dashboard' },
    { id: 'analytics', icon: BarChart3, labelKey: 'analytics' },
    { id: 'chat', icon: MessageCircle, labelKey: 'chat' },
  ];

  return (
    <nav className="backdrop-blur-xl bg-black/20 border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-violet-600 rounded-2xl flex items-center justify-center border border-white/20 shadow-lg shadow-pink-500/25">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">
              WishShare
            </span>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => onViewChange(item.id)}
                className={`gap-3 font-medium rounded-2xl px-6 py-2 transition-all duration-300 transform hover:scale-105 ${
                  activeView === item.id 
                    ? 'bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-xl shadow-pink-500/25' 
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {t(item.labelKey)}
              </Button>
            ))}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-12 w-12 rounded-2xl p-0 hover:bg-white/10">
                  <Avatar className="h-10 w-10 rounded-2xl border-2 border-white/30 shadow-lg">
                    <AvatarImage src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}&backgroundColor=b6e3f4,c0aede,d1d4f9,c084fc,fde68a,fb7185,86efac`} alt={user?.name} />
                    <AvatarFallback className="bg-gradient-to-br from-pink-500 to-violet-600 text-white font-bold rounded-2xl">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent 
                className="w-56 bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl" 
                align="end" 
                forceMount
              >
                <div className="flex flex-col space-y-1 p-4">
                  <p className="text-sm font-medium leading-none text-white">{user?.name}</p>
                  <p className="text-xs leading-none text-gray-400">
                    {user?.email}
                  </p>
                </div>
                
                <DropdownMenuSeparator className="bg-white/20" />
                
                <DropdownMenuItem 
                  onClick={() => onViewChange('profile')}
                  className="gap-3 font-medium rounded-xl hover:bg-white/10 m-1 text-gray-300 hover:text-white"
                >
                  <User className="h-4 w-4" />
                  {t('profile')}
                </DropdownMenuItem>
                
                <DropdownMenuItem className="gap-3 font-medium rounded-xl hover:bg-white/10 m-1 text-gray-300 hover:text-white">
                  <Settings className="h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                
                <DropdownMenuSeparator className="bg-white/20" />
                
                <DropdownMenuItem 
                  onClick={logout}
                  className="gap-3 font-medium text-red-400 focus:text-red-300 hover:bg-red-500/10 rounded-xl m-1"
                >
                  <LogOut className="h-4 w-4" />
                  {t('logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-center mt-6">
          <div className="flex bg-white/10 backdrop-blur-xl rounded-2xl p-1 border border-white/20">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => onViewChange(item.id)}
                className={`gap-2 text-xs font-medium rounded-xl px-4 py-2 transition-all duration-300 ${
                  activeView === item.id 
                    ? 'bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-sm' 
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="h-3 w-3" />
                {t(item.labelKey)}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;