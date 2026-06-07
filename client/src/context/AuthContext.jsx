import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser, getCurrentUser } from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('bazario_token'));
  const [loading, setLoading] = useState(true);

  // Initialize and verify authentication on app load
  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('bazario_token');
      if (savedToken) {
        try {
          const data = await getCurrentUser();
          if (data.success && data.user) {
            setUser(data.user);
            setToken(savedToken);
          } else {
            logout();
          }
        } catch (error) {
          console.error('Session initialization failed:', error);
          logout();
        }
      } else {
        logout();
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await loginUser(email, password);
      if (data.success && data.token) {
        localStorage.setItem('bazario_token', data.token);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      } else {
        throw new Error(data.message || 'Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const data = await registerUser(name, email, password);
      if (data.success && data.token) {
        localStorage.setItem('bazario_token', data.token);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      } else {
        throw new Error(data.message || 'Registration failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('bazario_token');
    setToken(null);
    setUser(null);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAdmin }}>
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
