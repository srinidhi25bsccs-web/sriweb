import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/DashboardScreen';
import VehicleScreen from '../screens/VehicleScreen';
import AddVehicleScreen from '../screens/AddVehicleScreen';
import TripsScreen from '../screens/TripsScreen';
import FuelMonitoringScreen from '../screens/FuelMonitoringScreen';
import MaintenanceScreen from '../screens/MaintenanceScreen';
import DriverScreen from '../screens/DriverScreen';
import DriverPerformanceScreen from '../screens/DriverPerformanceScreen';
import LiveTrackingScreen from '../screens/LiveTrackingScreen';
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
        {(props) => <DashboardScreen {...props} onLogout={onLogout} />}
      </Stack.Screen>
      <Stack.Screen
        name="Vehicles"
        component={VehicleScreen}
        options={{ title: 'Vehicles' }}
      />
      <Stack.Screen
        name="AddVehicle"
        component={AddVehicleScreen}
        options={({ route }) => ({
          title: route?.params?.vehicle ? 'Edit Vehicle' : 'Add Vehicle',
        })}
      />
      <Stack.Screen
        name="Trips"
        component={TripsScreen}
        options={{ title: 'Trips' }}
      />
      <Stack.Screen
        name="Fuel"
        component={FuelMonitoringScreen}
        options={{ title: 'Fuel Monitoring' }}
      />
      <Stack.Screen
        name="Maintenance"
        component={MaintenanceScreen}
        options={{ title: 'Maintenance' }}
      />
      <Stack.Screen
        name="Drivers"
        component={DriverScreen}
        options={{ title: 'Drivers' }}
      />
      <Stack.Screen
        name="DriverPerformance"
        component={DriverPerformanceScreen}
        options={{ title: 'Driver Performance' }}
      />
      <Stack.Screen
        name="Tracking"
        component={LiveTrackingScreen}
        options={{ title: 'Live Tracking' }}
      />
    </Stack.Navigator>
  );
};

export default AppStack;
