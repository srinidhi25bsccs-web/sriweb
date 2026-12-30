import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const INITIAL_VEHICLE_LOCATIONS = [
  {
    id: 'VEH-101',
    registrationNumber: 'KA-01-FP-4821',
    driver: 'Rajesh Kumar',
    status: 'Active',
    speedKmh: 54,
    latitude: 12.9716,
    longitude: 77.5946,
    lastUpdated: 'Just now',
  },
  {
    id: 'VEH-102',
    registrationNumber: 'MH-12-FP-9034',
    driver: 'Amit Sharma',
    status: 'Active',
    speedKmh: 62,
    latitude: 12.985,
    longitude: 77.612,
    lastUpdated: '1 min ago',
  },
  {
    id: 'VEH-103',
    registrationNumber: 'TN-09-FP-2156',
    driver: 'Suresh Babu',
    status: 'Idle',
    speedKmh: 0,
    latitude: 12.958,
    longitude: 77.575,
    lastUpdated: '6 mins ago',
  },
  {
    id: 'VEH-104',
    registrationNumber: 'DL-04-FP-7710',
    driver: 'Vikram Singh',
    status: 'Maintenance',
    speedKmh: 0,
    latitude: 12.965,
    longitude: 77.63,
    lastUpdated: '25 mins ago',
  },
];

const STATUS_COLORS = {
  Active: colors.success,
  Idle: colors.warning,
  Maintenance: colors.danger,
};

const LiveTrackingScreen = () => {
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLE_LOCATIONS);
  const [selectedVehicleId, setSelectedVehicleId] = useState(
    INITIAL_VEHICLE_LOCATIONS[0].id
  );

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  // Simulated GPS refresh; replace with real-time backend/WebSocket GPS feed
  const handleRefresh = () => {
    setVehicles((prev) =>
      prev.map((v) => {
        if (v.status !== 'Active') return v;
        const deltaLat = (Math.random() - 0.5) * 0.004;
        const deltaLng = (Math.random() - 0.5) * 0.004;
        return {
          ...v,
          latitude: Number((v.latitude + deltaLat).toFixed(5)),
          longitude: Number((v.longitude + deltaLng).toFixed(5)),
          speedKmh: Math.floor(Math.random() * 25) + 40,
          lastUpdated: 'Just now',
        };
      })
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.container}>
        {/* Top Bar with Vehicle Selector & Refresh */}
        <View style={styles.topBar}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {vehicles.map((v) => {
              const isSelected = v.id === selectedVehicle?.id;
              return (
                <TouchableOpacity
                  key={v.id}
                  style={[styles.chip, isSelected && styles.chipSelected]}
                  onPress={() => setSelectedVehicleId(v.id)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      isSelected && styles.chipTextSelected,
                    ]}
                  >
                    {v.registrationNumber}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <TouchableOpacity
            style={styles.refreshButton}
            onPress={handleRefresh}
            activeOpacity={0.85}
          >
            <Text style={styles.refreshText}>Refresh</Text>
          </TouchableOpacity>
        </View>

        {/* Map View */}
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 12.9716,
            longitude: 77.5946,
            latitudeDelta: 0.08,
            longitudeDelta: 0.08,
          }}
          region={
            selectedVehicle
              ? {
                  latitude: selectedVehicle.latitude,
                  longitude: selectedVehicle.longitude,
                  latitudeDelta: 0.05,
                  longitudeDelta: 0.05,
                }
              : undefined
          }
        >
          {vehicles.map((vehicle) => (
            <Marker
              key={vehicle.id}
              coordinate={{
                latitude: vehicle.latitude,
                longitude: vehicle.longitude,
              }}
              title={vehicle.registrationNumber}
              description={`${vehicle.status} • ${vehicle.driver}`}
              pinColor={STATUS_COLORS[vehicle.status] || colors.primary}
              onPress={() => setSelectedVehicleId(vehicle.id)}
            />
          ))}
        </MapView>

        {/* Selected Vehicle Details Card */}
        {selectedVehicle ? (
          <View style={styles.detailCard}>
            <View style={styles.detailHeader}>
              <View>
                <Text style={styles.regNumber}>
                  {selectedVehicle.registrationNumber}
                </Text>
                <Text style={styles.driverText}>
                  Driver: {selectedVehicle.driver}
                </Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor: `${
                      STATUS_COLORS[selectedVehicle.status] || colors.primary
                    }1F`,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    {
                      color:
                        STATUS_COLORS[selectedVehicle.status] || colors.primary,
                    },
                  ]}
                >
                  {selectedVehicle.status}
                </Text>
              </View>
            </View>

            <View style={styles.coordsRow}>
              <View style={styles.coordItem}>
                <Text style={styles.coordLabel}>Coordinates</Text>
                <Text style={styles.coordValue}>
                  {selectedVehicle.latitude.toFixed(4)},{' '}
                  {selectedVehicle.longitude.toFixed(4)}
                </Text>
              </View>
              <View style={styles.coordItem}>
                <Text style={styles.coordLabel}>Speed</Text>
                <Text style={styles.coordValue}>
                  {selectedVehicle.speedKmh} km/h
                </Text>
              </View>
              <View style={styles.coordItem}>
                <Text style={styles.coordLabel}>Updated</Text>
                <Text style={styles.coordValue}>
                  {selectedVehicle.lastUpdated}
                </Text>
              </View>
            </View>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  chipsRow: {
    gap: spacing.xs,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semibold,
    color: colors.textMuted,
  },
  chipTextSelected: {
    color: colors.card,
  },
  refreshButton: {
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 3,
    borderRadius: borderRadius.md,
  },
  refreshText: {
    color: colors.card,
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.bold,
  },
  map: {
    flex: 1,
  },
  detailCard: {
    backgroundColor: colors.card,
    padding: spacing.md,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    ...shadows.lg,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  regNumber: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
  },
  driverText: {
    fontSize: fonts.size.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semibold,
  },
  coordsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  coordItem: {
    flex: 1,
  },
  coordLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  coordValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
    color: colors.text,
    marginTop: 2,
  },
});

export default LiveTrackingScreen;
