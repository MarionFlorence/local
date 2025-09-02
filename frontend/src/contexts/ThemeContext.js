import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('dreamshare-theme');
    return saved ? JSON.parse(saved) : 'orange'; // Default to orange theme
  });

  // Legacy support for isDarkMode (for existing components)
  const isDarkMode = theme === 'blue';
  const isOrangeMode = theme === 'orange';
  const isBlueMode = theme === 'blue';

  useEffect(() => {
    localStorage.setItem('dreamshare-theme', JSON.stringify(theme));
    
    // Add theme classes to document and body
    document.documentElement.classList.remove('dark', 'orange', 'blue');
    document.body.classList.remove('dark', 'orange', 'blue');
    
    document.documentElement.classList.add(theme);
    document.body.classList.add(theme);
    
    // Legacy dark class for compatibility
    if (theme === 'blue') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'orange' ? 'blue' : 'orange');
  };

  const setOrangeTheme = () => setTheme('orange');
  const setBlueTheme = () => setTheme('blue');

  return (
    <ThemeContext.Provider value={{ 
      theme,
      isDarkMode, // Legacy support
      isOrangeMode,
      isBlueMode,
      toggleTheme,
      setOrangeTheme,
      setBlueTheme
    }}>
      {children}
    </ThemeContext.Provider>
  );
};