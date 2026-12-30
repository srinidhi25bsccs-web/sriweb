import React, { useMemo } from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import theme from '../theme/theme';
import { rankDrivers, sampleDriverMetrics } from '../utils/driverPerformance';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const getScoreColor = (score) => {
  if (score >= 85) return colors.success;
  if (score >= 70) return colors.warning;
  return colors.danger;
};

const DriverPerformanceScreen = ({ drivers = sampleDriverMetrics }) => {
  const rankedDrivers = useMemo(() => rankDrivers(drivers), [drivers]);

  const renderDriverCard = ({ item }) => {
    const scoreColor = getScoreColor(item.performanceScore);

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.nameRow}>
            <View style={styles.rankBadge}>
              <Text style={styles.rankText}>#{item.rank}</Text>
            </View>
            <Text style={styles.driverName}>{item.name}</Text>
          </View>
          <View
            style={[
              styles.scoreBadge,
              { backgroundColor: `${scoreColor}1F` },
            ]}
          >
            <Text style={[styles.scoreText, { color: scoreColor }]}>
              {item.performanceScore}/100
            </Text>
          </View>
        </View>

        <View style={styles.metricsGrid}>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Total Trips</Text>
            <Text style={styles.metricValue}>{item.totalTrips}</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Distance</Text>
            <Text style={styles.metricValue}>{item.totalDistanceKm} km</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Avg Duration</Text>
            <Text style={styles.metricValue}>{item.avgTripDuration}</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Idle Time</Text>
            <Text style={styles.metricValue}>{item.idleMinutes} min</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Fuel Used</Text>
            <Text style={styles.metricValue}>{item.fuelConsumedLiters} L</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <FlatList
        data={rankedDrivers}
        keyExtractor={(item) => item.id}
        renderItem={renderDriverCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.heading}>Driver Rankings & Metrics</Text>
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
  heading: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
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
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rankBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  rankText: {
    color: colors.card,
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.bold,
  },
  driverName: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
  },
  scoreBadge: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  scoreText: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    gap: spacing.sm,
  },
  metricItem: {
    width: '30%',
    marginBottom: spacing.xs,
  },
  metricLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  metricValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
    color: colors.text,
    marginTop: 2,
  },
});

export default DriverPerformanceScreen;
