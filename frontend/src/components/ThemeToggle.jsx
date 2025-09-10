import React from 'react';
import { Button } from './ui/button';
import { Moon, Circle, Flower2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, isWhiteMode, isSakuraMode, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      className={`relative overflow-hidden transition-all duration-500 rounded-full font-medium backdrop-blur-lg shadow-lg ${
        isWhiteMode
          ? 'bg-gray-100/80 border border-gray-300/50 text-slate-800 hover:bg-gray-200/80 hover:text-slate-900'
          : 'bg-pink-100/80 border border-pink-300/50 text-pink-800 hover:bg-pink-200/80 hover:text-pink-900'
      }`}
    >
      <div className="flex items-center gap-2 transition-all duration-500">
        {isWhiteMode ? (
          <>
            <span className="text-sm font-light">White</span>
          </>
        ) : (
          <>
            <span className="text-sm font-light">Sakura</span>
          </>
        )}
      </div>
    </Button>
  );
};

export default ThemeToggle;