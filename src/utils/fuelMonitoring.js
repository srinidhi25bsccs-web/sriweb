import theme from '../theme/theme';

const { colors } = theme;

export const LOW_FUEL_THRESHOLD = 20;

export const sampleFuelReadings = [
  {
    id: 'FUEL-101',
    vehicleNumber: 'KA-01-FP-4821',
    fuelType: 'Diesel',
    fuelLevel: 72,
    fuelConsumed: 18.5,
    distanceKm: 145,
  },
  {
    id: 'FUEL-102',
    vehicleNumber: 'MH-12-FP-9034',
    fuelType: 'Diesel',
    fuelLevel: 15,
    fuelConsumed: 22.0,
    distanceKm: 162,
  },
  {
    id: 'FUEL-103',
    vehicleNumber: 'TN-09-FP-2156',
    fuelType: 'Electric',
    fuelLevel: 84,
    fuelConsumed: 14.2,
    distanceKm: 98,
  },
  {
    id: 'FUEL-104',
    vehicleNumber: 'DL-04-FP-7710',
    fuelType: 'CNG',
    fuelLevel: 12,
    fuelConsumed: 9.8,
    distanceKm: 118,
  },
  {
    id: 'FUEL-105',
    vehicleNumber: 'GJ-05-FP-3398',
    fuelType: 'Diesel',
    fuelLevel: 54,
    fuelConsumed: 13.4,
    distanceKm: 112,
  },
];

export const getFuelUnit = (fuelType) => {
  if (fuelType === 'Electric') return 'kWh';
  if (fuelType === 'CNG') return 'kg';
  return 'L';
};

export const calculateFuelEfficiency = (distanceKm, fuelConsumed, fuelType) => {
  if (!fuelConsumed || fuelConsumed <= 0) return '0.0';
  const ratio = (distanceKm / fuelConsumed).toFixed(1);
  return `${ratio} km/${getFuelUnit(fuelType)}`;
};

export const isLowFuel = (fuelLevel, threshold = LOW_FUEL_THRESHOLD) =>
  fuelLevel <= threshold;

export const getFuelStatus = (fuelLevel) => {
  if (fuelLevel <= 15) {
    return { label: 'Critical', color: colors.danger };
  }
  if (fuelLevel <= LOW_FUEL_THRESHOLD) {
    return { label: 'Low Fuel', color: colors.warning };
  }
  return { label: 'Normal', color: colors.success };
};
