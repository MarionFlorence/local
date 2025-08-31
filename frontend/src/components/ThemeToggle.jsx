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
          ? 'bg-white/5 backdrop-blur-md border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white' 
          : 'bg-white/15 backdrop-blur-md border border-white/20 text-gray-700 hover:bg-white/30 shadow-sm hover:shadow-md'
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