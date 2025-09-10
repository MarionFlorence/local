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
    return saved ? JSON.parse(saved) : 'white'; // Default to white theme
  });

  // Theme support for Yellow/Matcha/White/Pink
  const isDarkMode = theme === 'matcha'; // Legacy support (matcha as "dark")
  const isYellowMode = theme === 'yellow';
  const isMatchaMode = theme === 'matcha';
  const isWhiteMode = theme === 'white';
  const isPinkMode = theme === 'pink';
  
  // Legacy support for components still using orange/blue
  const isOrangeMode = theme === 'yellow'; // Map yellow to orange mode
  const isBlueMode = theme === 'matcha';   // Map matcha to blue mode

  useEffect(() => {
    localStorage.setItem('dreamshare-theme', JSON.stringify(theme));
    
    // Add theme classes to document and body
    document.documentElement.classList.remove('dark', 'orange', 'blue', 'yellow', 'matcha', 'white', 'pink');
    document.body.classList.remove('dark', 'orange', 'blue', 'yellow', 'matcha', 'white', 'pink');
    
    document.documentElement.classList.add(theme);
    document.body.classList.add(theme);
    
    // Legacy dark class for compatibility
    if (theme === 'matcha') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    if (theme === 'white') {
      setTheme('pink');
    } else if (theme === 'pink') {
      setTheme('yellow');
    } else if (theme === 'yellow') {
      setTheme('matcha');
    } else {
      setTheme('white');
    }
  };

  const setYellowTheme = () => setTheme('yellow');
  const setMatchaTheme = () => setTheme('matcha');
  const setWhiteTheme = () => setTheme('white');
  const setPinkTheme = () => setTheme('pink');

  return (
    <ThemeContext.Provider value={{ 
      theme,
      isDarkMode, // Legacy support
      isYellowMode,
      isMatchaMode,
      isWhiteMode,
      isPinkMode,
      isOrangeMode, // Legacy mapping
      isBlueMode,   // Legacy mapping
      toggleTheme,
      setYellowTheme,
      setMatchaTheme,
      setWhiteTheme,
      setPinkTheme,
      setOrangeTheme: setYellowTheme, // Legacy mapping
      setBlueTheme: setMatchaTheme     // Legacy mapping
    }}>
      {children}
    </ThemeContext.Provider>
  );
};