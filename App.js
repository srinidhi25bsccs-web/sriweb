import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './src/navigation/AuthStack';
import AppStack from './src/navigation/AppStack';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <AppStack onLogout={() => setIsAuthenticated(false)} />
      ) : (
        <AuthStack onAuthenticate={() => setIsAuthenticated(true)} />
      )}
    </NavigationContainer>
  );
}
