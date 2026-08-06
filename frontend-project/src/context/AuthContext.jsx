import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('scms_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (token, username) => {
    localStorage.setItem('scms_token', token);
    localStorage.setItem('scms_user', JSON.stringify({ username }));
    setUser({ username });
  };

  const logout = () => {
    localStorage.removeItem('scms_token');
    localStorage.removeItem('scms_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
