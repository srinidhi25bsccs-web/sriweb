export const sampleDriverMetrics = [
  {
    id: 'DRV-101',
    name: 'Rajesh Kumar',
    totalTrips: 42,
    totalDistanceKm: 3840,
    totalDurationMinutes: 4620,
    idleMinutes: 95,
    fuelConsumedLiters: 410,
  },
  {
    id: 'DRV-102',
    name: 'Amit Sharma',
    totalTrips: 36,
    totalDistanceKm: 3120,
    totalDurationMinutes: 3960,
    idleMinutes: 140,
    fuelConsumedLiters: 365,
  },
  {
    id: 'DRV-103',
    name: 'Karan Patel',
    totalTrips: 48,
    totalDistanceKm: 4210,
    totalDurationMinutes: 4980,
    idleMinutes: 65,
    fuelConsumedLiters: 425,
  },
  {
    id: 'DRV-104',
    name: 'Suresh Babu',
    totalTrips: 29,
    totalDistanceKm: 2150,
    totalDurationMinutes: 3100,
    idleMinutes: 210,
    fuelConsumedLiters: 295,
  },
];

export const calculateAverageTripDuration = (
  totalDurationMinutes,
  totalTrips
) => {
  if (!totalTrips || totalTrips <= 0) return '0m';
  const avgMins = Math.round(totalDurationMinutes / totalTrips);
  const hrs = Math.floor(avgMins / 60);
  const mins = avgMins % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
};

export const calculatePerformanceScore = ({
  totalTrips,
  totalDistanceKm,
  idleMinutes,
  fuelConsumedLiters,
}) => {
  if (!totalTrips || totalTrips <= 0) return 0;

  const fuelEfficiency =
    fuelConsumedLiters > 0 ? totalDistanceKm / fuelConsumedLiters : 0;
  const idlePerTrip = idleMinutes / totalTrips;

  // Base 60 + efficiency bonus (up to 30) + trip volume bonus (up to 10) - idle penalty
  const efficiencyBonus = Math.min(30, fuelEfficiency * 3);
  const volumeBonus = Math.min(10, totalTrips * 0.25);
  const idlePenalty = Math.min(25, idlePerTrip * 2);

  const rawScore = 60 + efficiencyBonus + volumeBonus - idlePenalty;
  return Math.max(0, Math.min(100, Math.round(rawScore)));
};

export const rankDrivers = (drivers = []) => {
  const enriched = drivers.map((driver) => ({
    ...driver,
    avgTripDuration: calculateAverageTripDuration(
      driver.totalDurationMinutes,
      driver.totalTrips
    ),
    performanceScore: calculatePerformanceScore(driver),
  }));

  enriched.sort((a, b) => b.performanceScore - a.performanceScore);

  return enriched.map((driver, index) => ({
    ...driver,
    rank: index + 1,
  }));
};
