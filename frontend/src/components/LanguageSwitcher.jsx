import React from 'react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { languages } from '../utils/i18n';

const LanguageSwitcher = () => {
  const { language, switchLanguage } = useLanguage();
  const { isDarkMode } = useTheme();

  const currentLanguage = languages.find(lang => lang.code === language);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className={`gap-2 backdrop-blur-lg border rounded-full font-light transition-all duration-500 transform hover:scale-105 shadow-lg ${
            isDarkMode 
              ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20 hover:text-white'
              : 'bg-white/40 border-blue-200/50 text-slate-600 hover:bg-white/60 hover:text-slate-900'
          }`}
        >
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLanguage?.flag}</span>
          <span className="hidden md:inline">{currentLanguage?.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end"
        className={`backdrop-blur-lg border rounded-2xl shadow-xl ${
          isDarkMode 
            ? 'bg-black/20 border-white/20'
            : 'bg-white/40 border-blue-200/50'
        }`}
      >
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => switchLanguage(lang.code)}
            className={`gap-2 rounded-xl font-light transition-colors ${
              language === lang.code 
                ? isDarkMode 
                  ? 'bg-white/20 text-white' 
                  : 'bg-white/50 text-slate-900'
                : isDarkMode 
                  ? 'text-gray-300 hover:bg-white/20 hover:text-white' 
                  : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
            }`}
          >
            <span>{lang.flag}</span>
            <span>{lang.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;