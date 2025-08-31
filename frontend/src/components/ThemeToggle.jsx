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
      className={`relative overflow-hidden transition-all duration-500 rounded-2xl ${
        isDarkMode 
          ? 'bg-white/10 backdrop-blur-xl border border-white/20 text-gray-300 hover:bg-white/20 hover:text-white' 
          : 'bg-white/30 backdrop-blur-xl border border-white/30 text-gray-700 hover:bg-white/50 shadow-lg hover:shadow-xl'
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