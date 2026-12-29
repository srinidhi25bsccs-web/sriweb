import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/DashboardScreen';
import theme from '../theme/theme';

const Stack = createNativeStackNavigator();

const AppStack = ({ onLogout }) => {
  return (
    <Stack.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.card },
        headerTintColor: theme.colors.primary,
        headerTitleStyle: { fontWeight: theme.fonts.weight.bold },
      }}
    >
      <Stack.Screen name="Dashboard" options={{ title: 'FleetPulse' }}>
        {() => <DashboardScreen onLogout={onLogout} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export default AppStack;
