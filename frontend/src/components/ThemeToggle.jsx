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
      className={`relative overflow-hidden transition-all duration-500 rounded-full font-light backdrop-blur-lg ${
        isDarkMode 
          ? 'bg-white/10 border border-white/20 text-gray-300 hover:bg-white/20 hover:text-white shadow-lg' 
          : 'bg-white/40 border border-blue-200/50 text-slate-600 hover:bg-white/60 hover:text-slate-900 shadow-lg'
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