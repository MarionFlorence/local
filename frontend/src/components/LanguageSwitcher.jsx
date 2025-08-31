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
          className={`gap-2 backdrop-blur-md border rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
            isDarkMode 
              ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white'
              : 'bg-white/15 border-white/20 text-gray-700 hover:bg-white/30 hover:text-gray-900 shadow-sm hover:shadow-md'
          }`}
        >
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLanguage?.flag}</span>
          <span className="hidden md:inline">{currentLanguage?.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end"
        className={`backdrop-blur-md border rounded-2xl ${
          isDarkMode 
            ? 'bg-black/20 border-white/10'
            : 'bg-white/20 border-white/20 shadow-lg'
        }`}
      >
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => switchLanguage(lang.code)}
            className={`gap-2 rounded-xl font-medium transition-colors ${
              language === lang.code 
                ? isDarkMode 
                  ? 'bg-white/10 text-white' 
                  : 'bg-white/20 text-gray-900'
                : isDarkMode 
                  ? 'text-gray-300 hover:bg-white/10 hover:text-white' 
                  : 'text-gray-700 hover:bg-white/20 hover:text-gray-900'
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