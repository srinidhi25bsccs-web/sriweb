import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import theme from '../theme/theme';
import {
  calculateFuelEfficiency,
  getFuelStatus,
  getFuelUnit,
  isLowFuel,
  sampleFuelReadings,
} from '../utils/fuelMonitoring';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const FuelMonitoringScreen = ({ readings = sampleFuelReadings }) => {
  const lowFuelCount = readings.filter((r) => isLowFuel(r.fuelLevel)).length;

  const renderFuelCard = ({ item }) => {
    const status = getFuelStatus(item.fuelLevel);
    const efficiency = calculateFuelEfficiency(
      item.distanceKm,
      item.fuelConsumed,
      item.fuelType
    );
    const unit = getFuelUnit(item.fuelType);

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.vehicleNumber}>{item.vehicleNumber}</Text>
            <Text style={styles.fuelType}>{item.fuelType}</Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: `${status.color}1F` },
            ]}
          >
            <Text style={[styles.statusText, { color: status.color }]}>
              {status.label}
            </Text>
          </View>
        </View>

        {/* Fuel Level Bar */}
        <View style={styles.levelRow}>
          <Text style={styles.levelLabel}>Fuel Level</Text>
          <Text style={[styles.levelValue, { color: status.color }]}>
            {item.fuelLevel}%
          </Text>
        </View>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${Math.min(100, Math.max(0, item.fuelLevel))}%`,
                backgroundColor: status.color,
              },
            ]}
          />
        </View>

        {/* Metrics Row */}
        <View style={styles.metricsRow}>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Fuel Consumed</Text>
            <Text style={styles.metricValue}>
              {item.fuelConsumed} {unit}
            </Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Fuel Efficiency</Text>
            <Text style={styles.metricValue}>{efficiency}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <FlatList
        data={readings}
        keyExtractor={(item) => item.id}
        renderItem={renderFuelCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          lowFuelCount > 0 ? (
            <View style={styles.alertBanner}>
              <Text style={styles.alertTitle}>Low Fuel Alert</Text>
              <Text style={styles.alertSubtitle}>
                {lowFuelCount} vehicle{lowFuelCount > 1 ? 's' : ''} below 20%
                fuel level. Refueling recommended.
              </Text>
            </View>
          ) : null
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
  alertBanner: {
    backgroundColor: 'rgba(239, 68, 68, 0.10)',
    borderLeftWidth: 4,
    borderLeftColor: colors.danger,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  alertTitle: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.danger,
    marginBottom: 2,
  },
  alertSubtitle: {
    fontSize: fonts.size.sm,
    color: colors.text,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  vehicleNumber: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
  },
  fuelType: {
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
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  levelLabel: {
    fontSize: fonts.size.sm,
    color: colors.textMuted,
  },
  levelValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
  },
  progressTrack: {
    height: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  metricItem: {
    flex: 1,
  },
  metricLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  metricValue: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semibold,
    color: colors.text,
    marginTop: 2,
  },
});

export default FuelMonitoringScreen;
