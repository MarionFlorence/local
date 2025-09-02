import React from 'react';
import { Button } from './ui/button';
import { Flame, Droplets } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, isOrangeMode, isBlueMode, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      className={`relative overflow-hidden transition-all duration-500 rounded-full font-medium backdrop-blur-lg shadow-lg ${
        isOrangeMode 
          ? 'bg-white/40 border border-orange-200/50 text-slate-700 hover:bg-white/60 hover:text-slate-900' 
          : 'bg-white/40 border border-blue-200/50 text-slate-700 hover:bg-white/60 hover:text-slate-900'
      }`}
    >
      <div className="flex items-center gap-2 transition-all duration-500">
        {isOrangeMode ? (
          <>
            <Flame className="h-4 w-4 text-orange-500" />
            <span className="hidden sm:inline text-sm">Orange</span>
          </>
        ) : (
          <>
            <Droplets className="h-4 w-4 text-blue-500" />
            <span className="hidden sm:inline text-sm">Blue</span>
          </>
        )}
      </div>
    </Button>
  );
};

export default ThemeToggle;