import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('bazario_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    // Mock user login
    const mockUser = { id: '1', name: 'Demo User', email, role: 'user' };
    setUser(mockUser);
    localStorage.setItem('bazario_user', JSON.stringify(mockUser));
    setLoading(false);
    return mockUser;
  };

  const register = async (name, email, password) => {
    setLoading(true);
    // Mock user registration
    const mockUser = { id: '1', name, email, role: 'user' };
    setUser(mockUser);
    localStorage.setItem('bazario_user', JSON.stringify(mockUser));
    setLoading(false);
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bazario_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
