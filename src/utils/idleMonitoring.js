import theme from '../theme/theme';

const { colors } = theme;

export const EXCESSIVE_IDLE_MINUTES = 30;
export const IDLE_SPEED_THRESHOLD_KMH = 1;

export const sampleIdleVehicles = [
  {
    id: 'VEH-101',
    vehicleNumber: 'KA-01-FP-4821',
    driver: 'Rajesh Kumar',
    speedKmh: 48,
    stationaryMinutes: 0,
    totalIdleMinutesToday: 18,
    status: 'Moving',
  },
  {
    id: 'VEH-103',
    vehicleNumber: 'TN-09-FP-2156',
    driver: 'Suresh Babu',
    speedKmh: 0,
    stationaryMinutes: 42,
    totalIdleMinutesToday: 65,
    status: 'Idle',
  },
  {
    id: 'VEH-105',
    vehicleNumber: 'GJ-05-FP-3398',
    driver: 'Karan Patel',
    speedKmh: 0,
    stationaryMinutes: 14,
    totalIdleMinutesToday: 24,
    status: 'Idle',
  },
  {
    id: 'VEH-106',
    vehicleNumber: 'TS-07-FP-6642',
    driver: 'Naveen Reddy',
    speedKmh: 0,
    stationaryMinutes: 55,
    totalIdleMinutesToday: 90,
    status: 'Idle',
  },
];

/**
 * Calculate stationary duration in minutes from a start timestamp.
 */
export const calculateStationaryDuration = (
  stationarySinceMs,
  nowMs = Date.now()
) => {
  if (!stationarySinceMs || nowMs <= stationarySinceMs) return 0;
  return Math.floor((nowMs - stationarySinceMs) / 60000);
};

/**
 * Calculate total idle hours across all vehicles.
 */
export const calculateTotalIdleHours = (vehicles = []) => {
  const totalMinutes = vehicles.reduce(
    (sum, v) => sum + (v.totalIdleMinutesToday || 0),
    0
  );
  return Number((totalMinutes / 60).toFixed(1));
};

/**
 * Determine whether stationary duration exceeds the excessive idle threshold.
 */
export const isExcessiveIdle = (
  stationaryMinutes,
  threshold = EXCESSIVE_IDLE_MINUTES
) => stationaryMinutes >= threshold;

/**
 * Return vehicle idle status and warning indicator color.
 */
export const getIdleStatus = (vehicle) => {
  if (vehicle.speedKmh > IDLE_SPEED_THRESHOLD_KMH) {
    return { label: 'Moving', color: colors.success, isWarning: false };
  }
  if (isExcessiveIdle(vehicle.stationaryMinutes)) {
    return { label: 'Excessive Idle', color: colors.danger, isWarning: true };
  }
  return { label: 'Idle', color: colors.warning, isWarning: false };
};

/**
 * Simulate a GPS update tick for idle-time monitoring.
 */
export const simulateGpsUpdates = (vehicles = []) =>
  vehicles.map((vehicle) => {
    const isStationary = vehicle.speedKmh <= IDLE_SPEED_THRESHOLD_KMH;
    if (!isStationary) {
      return {
        ...vehicle,
        stationaryMinutes: 0,
        status: 'Moving',
      };
    }

    const nextStationary = (vehicle.stationaryMinutes || 0) + 1;
    const nextTotalIdle = (vehicle.totalIdleMinutesToday || 0) + 1;

    return {
      ...vehicle,
      stationaryMinutes: nextStationary,
      totalIdleMinutesToday: nextTotalIdle,
      status: isExcessiveIdle(nextStationary) ? 'Excessive Idle' : 'Idle',
    };
  });
