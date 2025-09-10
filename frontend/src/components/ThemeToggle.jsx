import React from 'react';
import { Button } from './ui/button';
import { Flame, Droplets, Zap, Leaf, Circle, Heart } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, isYellowMode, isMatchaMode, isWhiteMode, isPinkMode, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      className={`relative overflow-hidden transition-all duration-500 rounded-full font-medium backdrop-blur-lg shadow-lg ${
        isWhiteMode
          ? 'bg-gray-100/80 border border-gray-300/50 text-slate-800 hover:bg-gray-200/80 hover:text-slate-900'
          : isPinkMode
          ? 'bg-pink-100/80 border border-pink-300/50 text-pink-800 hover:bg-pink-200/80 hover:text-pink-900'
          : isYellowMode 
          ? 'bg-white/40 border border-yellow-200/50 text-slate-700 hover:bg-white/60 hover:text-slate-900' 
          : 'bg-white/40 border border-green-200/50 text-slate-700 hover:bg-white/60 hover:text-slate-900'
      }`}
    >
      <div className="flex items-center gap-2 transition-all duration-500">
        {isWhiteMode ? (
          <>
            <Circle className="h-4 w-4 text-gray-600 fill-white stroke-2" />
            <span className="hidden sm:inline text-sm">White</span>
          </>
        ) : isPinkMode ? (
          <>
            <Heart className="h-4 w-4 text-pink-600 fill-pink-200" />
            <span className="hidden sm:inline text-sm">Pink</span>
          </>
        ) : isYellowMode ? (
          <>
            <div className="relative">
              {/* Green lemon on bright yellow background */}
              <div className="w-4 h-4 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
              </div>
            </div>
            <span className="hidden sm:inline text-sm">Yellow</span>
          </>
        ) : (
          <>
            <Leaf className="h-4 w-4 text-green-600" />
            <span className="hidden sm:inline text-sm">Matcha</span>
          </>
        )}
      </div>
    </Button>
  );
};

export default ThemeToggle;