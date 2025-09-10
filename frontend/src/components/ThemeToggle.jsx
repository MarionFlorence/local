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
            <Circle className="h-4 w-4 text-gray-600 fill-white stroke-2" />
            <span className="hidden sm:inline text-sm">White</span>
          </>
        ) : (
          <>
            <Flower2 className="h-4 w-4 text-pink-600 fill-pink-200" />
            <span className="hidden sm:inline text-sm">Sakura</span>
          </>
        )}
      </div>
    </Button>
  );
};

export default ThemeToggle;