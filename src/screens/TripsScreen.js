import React, { useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const INITIAL_TRIPS = [
  {
    id: 'TRP-201',
    vehicleNumber: 'KA-01-FP-4821',
    driver: 'Rajesh Kumar',
    startLocation: 'Bengaluru Hub',
    destination: 'Mysuru Warehouse',
    startTime: '08:30 AM',
    endTime: '11:15 AM',
    distance: '145 km',
    duration: '2h 45m',
    status: 'Completed',
  },
  {
    id: 'TRP-202',
    vehicleNumber: 'MH-12-FP-9034',
    driver: 'Amit Sharma',
    startLocation: 'Pune Depot',
    destination: 'Mumbai Port',
    startTime: '06:00 AM',
    endTime: '09:20 AM',
    distance: '162 km',
    duration: '3h 20m',
    status: 'Completed',
  },
  {
    id: 'TRP-203',
    vehicleNumber: 'GJ-05-FP-3398',
    driver: 'Karan Patel',
    startLocation: 'Ahmedabad Ring Road',
    destination: 'Vadodara Terminal',
    startTime: '01:10 PM',
    endTime: '03:05 PM',
    distance: '112 km',
    duration: '1h 55m',
    status: 'Completed',
  },
];

const formatTime = (date) =>
  date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

const formatDuration = (startMs, endMs) => {
  const totalMins = Math.max(1, Math.round((endMs - startMs) / 60000));
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
};

const TripsScreen = () => {
  const [trips, setTrips] = useState(INITIAL_TRIPS);
  const [activeTrip, setActiveTrip] = useState(null);

  const [vehicleNumber, setVehicleNumber] = useState('');
  const [driver, setDriver] = useState('');
  const [startLocation, setStartLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [formError, setFormError] = useState('');

  const handleStartTrip = () => {
    if (
      !vehicleNumber.trim() ||
      !driver.trim() ||
      !startLocation.trim() ||
      !destination.trim()
    ) {
      setFormError('Please fill in all trip fields before starting.');
      return;
    }

    setFormError('');
    const now = new Date();
    setActiveTrip({
      id: `TRP-${Date.now()}`,
      vehicleNumber: vehicleNumber.trim().toUpperCase(),
      driver: driver.trim(),
      startLocation: startLocation.trim(),
      destination: destination.trim(),
      startTime: formatTime(now),
      startedAtMs: now.getTime(),
      status: 'In Progress',
    });

    setVehicleNumber('');
    setDriver('');
    setStartLocation('');
    setDestination('');
  };

  const handleEndTrip = () => {
    if (!activeTrip) return;

    const now = new Date();
    const completedTrip = {
      ...activeTrip,
      endTime: formatTime(now),
      distance: `${Math.floor(Math.random() * 80) + 15} km`,
      duration: formatDuration(activeTrip.startedAtMs, now.getTime()),
      status: 'Completed',
    };

    setTrips((prev) => [completedTrip, ...prev]);
    setActiveTrip(null);
  };

  const renderTripCard = ({ item }) => (
    <View style={styles.tripCard}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.vehicleNumber}>{item.vehicleNumber}</Text>
          <Text style={styles.driverName}>Driver: {item.driver}</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <Text style={styles.routeText}>
        {item.startLocation} → {item.destination}
      </Text>

      <View style={styles.metaGrid}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Start</Text>
          <Text style={styles.metaValue}>{item.startTime}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>End</Text>
          <Text style={styles.metaValue}>{item.endTime}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Distance</Text>
          <Text style={styles.metaValue}>{item.distance}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Duration</Text>
          <Text style={styles.metaValue}>{item.duration}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <FlatList
        data={trips}
        keyExtractor={(item) => item.id}
        renderItem={renderTripCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            {activeTrip ? (
              <View style={styles.activeCard}>
                <Text style={styles.activeTitle}>Active Trip</Text>
                <Text style={styles.vehicleNumber}>
                  {activeTrip.vehicleNumber}
                </Text>
                <Text style={styles.driverName}>
                  Driver: {activeTrip.driver}
                </Text>
                <Text style={styles.routeText}>
                  {activeTrip.startLocation} → {activeTrip.destination}
                </Text>
                <Text style={styles.activeMeta}>
                  Started at {activeTrip.startTime}
                </Text>
                <PrimaryButton
                  title="End Trip"
                  onPress={handleEndTrip}
                  style={styles.endButton}
                />
              </View>
            ) : (
              <View style={styles.formCard}>
                <Text style={styles.sectionTitle}>Start New Trip</Text>
                <InputField
                  label="Vehicle Number"
                  placeholder="KA-01-FP-4821"
                  value={vehicleNumber}
                  onChangeText={setVehicleNumber}
                  autoCapitalize="characters"
                />
                <InputField
                  label="Driver"
                  placeholder="Driver name"
                  value={driver}
                  onChangeText={setDriver}
                />
                <InputField
                  label="Starting Location"
                  placeholder="e.g. Bengaluru Hub"
                  value={startLocation}
                  onChangeText={setStartLocation}
                />
                <InputField
                  label="Destination"
                  placeholder="e.g. Mysuru Warehouse"
                  value={destination}
                  onChangeText={setDestination}
                />
                {formError ? (
                  <Text style={styles.errorText}>{formError}</Text>
                ) : null}
                <PrimaryButton title="Start Trip" onPress={handleStartTrip} />
              </View>
            )}

            <Text style={styles.sectionTitle}>Trip History</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...shadows.md,
  },
  activeCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
    ...shadows.md,
  },
  activeTitle: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
    color: colors.success,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  activeMeta: {
    fontSize: fonts.size.sm,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  endButton: {
    backgroundColor: colors.danger,
  },
  errorText: {
    fontSize: fonts.size.sm,
    color: colors.danger,
    marginBottom: spacing.md,
  },
  tripCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  vehicleNumber: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.text,
  },
  driverName: {
    fontSize: fonts.size.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semibold,
    color: colors.success,
  },
  routeText: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.medium,
    color: colors.primary,
    marginVertical: spacing.sm,
  },
  metaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  metaValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
    color: colors.text,
    marginTop: 2,
  },
});

export default TripsScreen;
