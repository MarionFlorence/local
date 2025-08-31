import React from 'react';
import { Button } from './ui/button';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      className={`relative overflow-hidden transition-all duration-500 rounded-full font-light ${
        isDarkMode 
          ? 'bg-white/5 backdrop-blur-sm border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white' 
          : 'bg-white/30 backdrop-blur-sm border border-slate-200/20 text-slate-600 hover:bg-slate-100/50 hover:text-slate-900'
      }`}
    >
      <div className="flex items-center gap-2 transition-all duration-500">
        {isDarkMode ? (
          <>
            <Moon className="h-4 w-4" />
            <span className="hidden sm:inline text-xs">Dark</span>
          </>
        ) : (
          <>
            <Sun className="h-4 w-4" />
            <span className="hidden sm:inline text-xs">Light</span>
          </>
        )}
      </div>
    </Button>
  );
};

export default ThemeToggle;