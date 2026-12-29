import * as Location from 'expo-location';

/**
 * Request foreground location permissions from the user.
 * @returns {Promise<{ granted: boolean, status: string }>}
 */
export const requestLocationPermission = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return {
      granted: status === 'granted',
      status,
    };
  } catch (error) {
    throw new Error(error.message || 'Failed to request location permission.');
  }
};

/**
 * Retrieve the device's current GPS coordinates.
 * @returns {Promise<{ latitude: number, longitude: number, speed: number|null, heading: number|null, timestamp: number }>}
 */
export const getCurrentLocation = async () => {
  const { granted } = await requestLocationPermission();
  if (!granted) {
    throw new Error('Location permission denied. Please enable GPS access.');
  }

  try {
    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    const { latitude, longitude, speed, heading } = position.coords;
    return {
      latitude,
      longitude,
      speed: speed ?? 0,
      heading: heading ?? 0,
      timestamp: position.timestamp,
    };
  } catch (error) {
    throw new Error(error.message || 'Unable to retrieve current GPS location.');
  }
};

/**
 * Subscribe to live GPS location updates.
 * @param {(coords: object) => void} onUpdate
 * @param {(error: Error) => void} [onError]
 * @param {{ timeInterval?: number, distanceInterval?: number }} [options]
 * @returns {Promise<{ remove: () => void }>}
 */
export const watchLocation = async (
  onUpdate,
  onError,
  options = { timeInterval: 5000, distanceInterval: 10 }
) => {
  const { granted } = await requestLocationPermission();
  if (!granted) {
    const permError = new Error(
      'Location permission denied. Please enable GPS access.'
    );
    if (onError) onError(permError);
    throw permError;
  }

  try {
    const subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: options.timeInterval ?? 5000,
        distanceInterval: options.distanceInterval ?? 10,
      },
      (position) => {
        const { latitude, longitude, speed, heading } = position.coords;
        onUpdate({
          latitude,
          longitude,
          speed: speed ?? 0,
          heading: heading ?? 0,
          timestamp: position.timestamp,
        });
      }
    );

    return subscription;
  } catch (error) {
    const watchError = new Error(
      error.message || 'Failed to start live location updates.'
    );
    if (onError) onError(watchError);
    throw watchError;
  }
};

/**
 * Format a location payload keyed by vehicle ID for multi-vehicle tracking.
 */
export const formatVehicleLocation = (vehicleId, coords) => ({
  vehicleId,
  latitude: coords.latitude,
  longitude: coords.longitude,
  speed: coords.speed ?? 0,
  heading: coords.heading ?? 0,
  timestamp: coords.timestamp || Date.now(),
});

export default {
  requestLocationPermission,
  getCurrentLocation,
  watchLocation,
  formatVehicleLocation,
};
