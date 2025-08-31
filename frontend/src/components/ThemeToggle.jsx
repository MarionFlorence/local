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
      className={`relative overflow-hidden transition-all duration-500 rounded-full ${
        isDarkMode 
          ? 'bg-white/10 backdrop-blur-sm border border-white/20 text-gray-300 hover:bg-white/20 hover:text-white' 
          : 'bg-slate-100/50 backdrop-blur-sm border border-slate-200/30 text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
      }`}
    >
      <div className={`flex items-center gap-2 transition-transform duration-500 ${isDarkMode ? 'translate-x-0' : 'translate-x-0'}`}>
        {isDarkMode ? (
          <>
            <Moon className="h-4 w-4" />
            <span className="hidden sm:inline">Dark</span>
          </>
        ) : (
          <>
            <Sun className="h-4 w-4" />
            <span className="hidden sm:inline">Light</span>
          </>
        )}
      </div>
    </Button>
  );
};

export default ThemeToggle;