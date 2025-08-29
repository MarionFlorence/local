import React from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Heart, Home, BarChart3, MessageCircle, User, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import LanguageSwitcher from './LanguageSwitcher';

const Navigation = ({ activeView, onViewChange }) => {
  const { user, logout } = useAuth();
  const { language } = useLanguage();
  const { t } = useTranslation(language);

  const navItems = [
    { id: 'dashboard', icon: Home, labelKey: 'dashboard' },
    { id: 'analytics', icon: BarChart3, labelKey: 'analytics' },
    { id: 'chat', icon: MessageCircle, labelKey: 'chat' },
  ];

  return (
    <nav className="backdrop-blur-xl bg-white/40 border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/30 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/40">
              <Heart className="h-5 w-5 text-gray-600" />
            </div>
            <span className="text-2xl font-extralight text-gray-800">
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
                className={`gap-3 font-light rounded-2xl px-6 py-2 transition-all duration-300 ${
                  activeView === item.id 
                    ? 'bg-white/30 backdrop-blur-xl text-gray-800 border border-white/40' 
                    : 'text-gray-600 hover:bg-white/20 hover:text-gray-800'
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
                <Button variant="ghost" className="relative h-12 w-12 rounded-2xl p-0 hover:bg-white/20">
                  <Avatar className="h-10 w-10 rounded-2xl border-2 border-white/30">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-white/30 backdrop-blur-xl text-gray-700 font-light rounded-2xl border border-white/40">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent 
                className="w-56 bg-white/40 backdrop-blur-xl border border-white/30 rounded-2xl" 
                align="end" 
                forceMount
              >
                <div className="flex flex-col space-y-1 p-4">
                  <p className="text-sm font-light leading-none text-gray-800">{user?.name}</p>
                  <p className="text-xs leading-none text-gray-600 font-light">
                    {user?.email}
                  </p>
                </div>
                
                <DropdownMenuSeparator className="bg-white/20" />
                
                <DropdownMenuItem 
                  onClick={() => onViewChange('profile')}
                  className="gap-3 font-light rounded-xl hover:bg-white/20 m-1"
                >
                  <User className="h-4 w-4" />
                  {t('profile')}
                </DropdownMenuItem>
                
                <DropdownMenuItem className="gap-3 font-light rounded-xl hover:bg-white/20 m-1">
                  <Settings className="h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                
                <DropdownMenuSeparator className="bg-white/20" />
                
                <DropdownMenuItem 
                  onClick={logout}
                  className="gap-3 font-light text-red-600 focus:text-red-600 hover:bg-red-50/50 rounded-xl m-1"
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
          <div className="flex bg-white/20 backdrop-blur-xl rounded-2xl p-1 border border-white/30">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => onViewChange(item.id)}
                className={`gap-2 text-xs font-light rounded-xl px-4 py-2 transition-all duration-300 ${
                  activeView === item.id 
                    ? 'bg-white/30 backdrop-blur-xl text-gray-800 shadow-sm' 
                    : 'text-gray-600 hover:bg-white/20'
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