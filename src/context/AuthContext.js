import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CURRENT_USER_KEY = '@fleetpulse_current_user';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSavedSession = async () => {
      try {
        const savedUser = await AsyncStorage.getItem(CURRENT_USER_KEY);
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Failed to load saved session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSavedSession();
  }, []);

  const register = async ({ name, email, phone, companyName }) => {
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      companyName,
    };
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const login = async ({ email }) => {
    const loggedInUser = {
      id: Date.now().toString(),
      email,
    };
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    return loggedInUser;
  };

  const logout = async () => {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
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
