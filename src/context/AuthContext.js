import React, { createContext, useContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_STORAGE_KEY = '@fleetpulse_users';
const CURRENT_USER_KEY = '@fleetpulse_current_user';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const getStoredUsers = async () => {
    const raw = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  };

  const register = async ({ name, email, phone, companyName, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = await getStoredUsers();

    const duplicate = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    if (duplicate) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      companyName: companyName.trim(),
      password,
    };

    const updatedUsers = [...users, newUser];
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));

    const { password: _, ...sessionUser } = newUser;
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
    return sessionUser;
  };

  const login = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = await getStoredUsers();

    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (!matchedUser || matchedUser.password !== password) {
      throw new Error('Invalid email or password.');
    }

    const { password: _, ...sessionUser } = matchedUser;
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
    return sessionUser;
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
