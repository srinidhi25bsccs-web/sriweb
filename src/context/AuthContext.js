import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const register = ({ name, email, phone, companyName }) => {
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      companyName,
    };
    setUser(newUser);
    return newUser;
  };

  const login = ({ email }) => {
    const loggedInUser = {
      id: Date.now().toString(),
      email,
    };
    setUser(loggedInUser);
    return loggedInUser;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        register,
        login,
        logout,
      }}
    >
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

export default AuthContext;
