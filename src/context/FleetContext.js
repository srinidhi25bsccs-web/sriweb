import React, { createContext, useContext, useEffect, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';
import sampleVehicles from '../utils/sampleVehicles';

const FleetContext = createContext(null);

const initialState = {
  vehicles: [],
  trips: [],
  isLoading: true,
};

const ACTION_TYPES = {
  LOAD_DATA: 'LOAD_DATA',
  SET_LOADING: 'SET_LOADING',
  ADD_VEHICLE: 'ADD_VEHICLE',
  UPDATE_VEHICLE: 'UPDATE_VEHICLE',
  DELETE_VEHICLE: 'DELETE_VEHICLE',
  ADD_TRIP: 'ADD_TRIP',
  UPDATE_TRIP: 'UPDATE_TRIP',
  RESET: 'RESET',
};

const fleetReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case ACTION_TYPES.LOAD_DATA:
      return {
        ...state,
        vehicles: action.payload.vehicles,
        trips: action.payload.trips,
        isLoading: false,
      };
    case ACTION_TYPES.ADD_VEHICLE:
      return { ...state, vehicles: [action.payload, ...state.vehicles] };
    case ACTION_TYPES.UPDATE_VEHICLE:
      return {
        ...state,
        vehicles: state.vehicles.map((v) =>
          v.id === action.payload.id ? action.payload : v
        ),
      };
    case ACTION_TYPES.DELETE_VEHICLE:
      return {
        ...state,
        vehicles: state.vehicles.filter((v) => v.id !== action.payload),
      };
    case ACTION_TYPES.ADD_TRIP:
      return { ...state, trips: [action.payload, ...state.trips] };
    case ACTION_TYPES.UPDATE_TRIP:
      return {
        ...state,
        trips: state.trips.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case ACTION_TYPES.RESET:
      return { ...initialState, isLoading: false };
    default:
      return state;
  }
};

export const FleetProvider = ({ children }) => {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(fleetReducer, initialState);

  const vehiclesKey = user?.id ? `@fleetpulse_vehicles_${user.id}` : null;
  const tripsKey = user?.id ? `@fleetpulse_trips_${user.id}` : null;

  useEffect(() => {
    const loadUserFleetData = async () => {
      if (!user?.id) {
        dispatch({ type: ACTION_TYPES.RESET });
        return;
      }

      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });
      try {
        const [storedVehicles, storedTrips] = await Promise.all([
          AsyncStorage.getItem(vehiclesKey),
          AsyncStorage.getItem(tripsKey),
        ]);

        const vehicles = storedVehicles
          ? JSON.parse(storedVehicles)
          : sampleVehicles.map((v) => ({ ...v, userId: user.id }));

        const trips = storedTrips ? JSON.parse(storedTrips) : [];

        dispatch({
          type: ACTION_TYPES.LOAD_DATA,
          payload: { vehicles, trips },
        });
      } catch (error) {
        console.error('Failed to load fleet data:', error);
        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
      }
    };

    loadUserFleetData();
  }, [user?.id, vehiclesKey, tripsKey]);

  const persistVehicles = async (nextVehicles) => {
    if (vehiclesKey) {
      await AsyncStorage.setItem(vehiclesKey, JSON.stringify(nextVehicles));
    }
  };

  const persistTrips = async (nextTrips) => {
    if (tripsKey) {
      await AsyncStorage.setItem(tripsKey, JSON.stringify(nextTrips));
    }
  };

  const addVehicle = async (vehicle) => {
    const record = { ...vehicle, userId: user?.id };
    dispatch({ type: ACTION_TYPES.ADD_VEHICLE, payload: record });
    await persistVehicles([record, ...state.vehicles]);
    return record;
  };

  const updateVehicle = async (vehicle) => {
    const record = { ...vehicle, userId: user?.id };
    dispatch({ type: ACTION_TYPES.UPDATE_VEHICLE, payload: record });
    await persistVehicles(
      state.vehicles.map((v) => (v.id === record.id ? record : v))
    );
    return record;
  };

  const deleteVehicle = async (vehicleId) => {
    dispatch({ type: ACTION_TYPES.DELETE_VEHICLE, payload: vehicleId });
    await persistVehicles(state.vehicles.filter((v) => v.id !== vehicleId));
  };

  const addTrip = async (trip) => {
    const record = { ...trip, userId: user?.id };
    dispatch({ type: ACTION_TYPES.ADD_TRIP, payload: record });
    await persistTrips([record, ...state.trips]);
    return record;
  };

  const updateTrip = async (trip) => {
    const record = { ...trip, userId: user?.id };
    dispatch({ type: ACTION_TYPES.UPDATE_TRIP, payload: record });
    await persistTrips(
      state.trips.map((t) => (t.id === record.id ? record : t))
    );
    return record;
  };

  return (
    <FleetContext.Provider
      value={{
        vehicles: state.vehicles,
        trips: state.trips,
        isLoading: state.isLoading,
        addVehicle,
        updateVehicle,
        deleteVehicle,
        addTrip,
        updateTrip,
      }}
    >
      {children}
    </FleetContext.Provider>
  );
};

export const useFleet = () => {
  const context = useContext(FleetContext);
  if (!context) {
    throw new Error('useFleet must be used within a FleetProvider');
  }
  return context;
};

export default FleetContext;
