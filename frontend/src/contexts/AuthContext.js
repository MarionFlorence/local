import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('wishlist-user');
    if (saved) {
      return JSON.parse(saved);
    }
    // Auto-login for testing purposes
    const testUser = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=test&backgroundColor=b6e3f4,c0aede,d1d4f9',
      createdAt: new Date().toISOString()
    };
    return testUser;
  });
  
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('wishlist-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('wishlist-user');
    }
  }, [user]);

  const login = async (email, password) => {
    setIsLoading(true);
    // Simulate API call with mock data
    setTimeout(() => {
      const mockUser = {
        id: '1',
        email,
        name: email.split('@')[0],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}&backgroundColor=b6e3f4,c0aede,d1d4f9,c084fc,fde68a,fb7185,86efac`,
        createdAt: new Date().toISOString()
      };
      setUser(mockUser);
      setIsLoading(false);
    }, 1000);
  };

  const register = async (name, email, password) => {
    setIsLoading(true);
    // Simulate API call with mock data
    setTimeout(() => {
      const mockUser = {
        id: Date.now().toString(),
        email,
        name,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}&backgroundColor=b6e3f4,c0aede,d1d4f9,c084fc,fde68a,fb7185,86efac`,
        createdAt: new Date().toISOString()
      };
      setUser(mockUser);
      setIsLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      register,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};