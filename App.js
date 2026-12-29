import React from 'react';
import WelcomeScreen from './src/screens/WelcomeScreen';

export default function App() {
  const handleLogin = () => {
    // Navigate to Login screen
    console.log('Login pressed');
  };

  const handleRegister = () => {
    // Navigate to Register screen
    console.log('Register pressed');
  };

  return <WelcomeScreen onLogin={handleLogin} onRegister={handleRegister} />;
}
