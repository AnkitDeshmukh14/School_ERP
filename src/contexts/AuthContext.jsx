import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USERS } from '../constants/roles';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for active session
    const savedUser = localStorage.getItem('erp_user');
    const token = localStorage.getItem('erp_token');
    
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Find user by email (or just assign the matching role mock user)
      let matchedUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      // If we selected a role specifically, prefer that mock user
      if (role) {
        const roleUser = MOCK_USERS.find(u => u.role === role);
        if (roleUser) matchedUser = roleUser;
      }

      if (!matchedUser) {
        // Fallback mock user if not matched
        matchedUser = {
          id: 'temp',
          name: email.split('@')[0].toUpperCase(),
          email: email,
          role: role || 'Admin',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
        };
      }

      localStorage.setItem('erp_user', JSON.stringify(matchedUser));
      localStorage.setItem('erp_token', 'mock_jwt_token_xxxxxx');
      setUser(matchedUser);
      return matchedUser;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('erp_user');
    localStorage.removeItem('erp_token');
    setUser(null);
  };

  const updateProfile = (updatedData) => {
    const newUser = { ...user, ...updatedData };
    localStorage.setItem('erp_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const changePassword = async (oldPassword, newPassword) => {
    // Mock password change API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile, changePassword, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
