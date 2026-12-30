import React, { useMemo, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const SERVICE_CATEGORIES = [
  'All',
  'Oil Change',
  'Tyre Check',
  'Engine Service',
  'General Inspection',
];

const INITIAL_MAINTENANCE = [
  {
    id: 'MNT-301',
    vehicleNumber: 'DL-04-FP-7710',
    serviceType: 'Engine Service',
    lastServiceDate: '2026-06-15',
    nextServiceDate: '2026-12-15',
    status: 'Overdue',
  },
  {
    id: 'MNT-302',
    vehicleNumber: 'KA-01-FP-4821',
    serviceType: 'Oil Change',
    lastServiceDate: '2026-10-01',
    nextServiceDate: '2027-01-05',
    status: 'Upcoming',
  },
  {
    id: 'MNT-303',
    vehicleNumber: 'MH-12-FP-9034',
    serviceType: 'Tyre Check',
    lastServiceDate: '2026-09-10',
    nextServiceDate: '2026-12-20',
    status: 'Overdue',
  },
  {
    id: 'MNT-304',
    vehicleNumber: 'TN-09-FP-2156',
    serviceType: 'General Inspection',
    lastServiceDate: '2026-11-20',
    nextServiceDate: '2027-02-20',
    status: 'Completed',
  },
  {
    id: 'MNT-305',
    vehicleNumber: 'GJ-05-FP-3398',
    serviceType: 'Oil Change',
    lastServiceDate: '2026-10-12',
    nextServiceDate: '2027-01-12',
    status: 'Upcoming',
  },
];

const STATUS_COLORS = {
  Overdue: colors.danger,
  Upcoming: colors.warning,
  Completed: colors.success,
};

const MaintenanceScreen = ({ records = INITIAL_MAINTENANCE }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const overdueCount = records.filter((r) => r.status === 'Overdue').length;
  const upcomingCount = records.filter((r) => r.status === 'Upcoming').length;

  const filteredRecords = useMemo(() => {
    if (selectedCategory === 'All') return records;
    return records.filter((r) => r.serviceType === selectedCategory);
  }, [records, selectedCategory]);

  const renderCard = ({ item }) => {
    const statusColor = STATUS_COLORS[item.status] || colors.textMuted;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.vehicleNumber}>{item.vehicleNumber}</Text>
            <Text style={styles.serviceType}>{item.serviceType}</Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: `${statusColor}1F` },
            ]}
          >
            <Text style={[styles.statusText, { color: statusColor }]}>
              {item.status}
            </Text>
          </View>
        </View>

        <View style={styles.datesRow}>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Last Service</Text>
            <Text style={styles.dateValue}>{item.lastServiceDate}</Text>
          </View>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Next Service</Text>
            <Text style={styles.dateValue}>{item.nextServiceDate}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.container}>
        {/* Upcoming & Overdue Alerts Banner */}
        {(overdueCount > 0 || upcomingCount > 0) && (
          <View style={styles.alertBanner}>
            <Text style={styles.alertTitle}>Service Alerts</Text>
            <Text style={styles.alertSubtitle}>
              {overdueCount} Overdue • {upcomingCount} Upcoming
            </Text>
          </View>
        )}

        {/* Service Category Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
          style={styles.categoriesScroll}
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  isActive && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(category)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isActive && styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Maintenance Records List */}
        <FlatList
          data={filteredRecords}
          keyExtractor={(item) => item.id}
          renderItem={renderCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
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
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  alertBanner: {
    backgroundColor: 'rgba(239, 68, 68, 0.10)',
    borderLeftWidth: 4,
    borderLeftColor: colors.danger,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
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
  categoriesScroll: {
    maxHeight: 44,
    marginBottom: spacing.md,
  },
  categoriesRow: {
    gap: spacing.sm,
    alignItems: 'center',
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semibold,
    color: colors.textMuted,
  },
  categoryTextActive: {
    color: colors.card,
  },
  listContent: {
    paddingBottom: spacing.xl,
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
  serviceType: {
    fontSize: fonts.size.sm,
    color: colors.primary,
    fontWeight: fonts.weight.medium,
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
  datesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  dateItem: {
    flex: 1,
  },
  dateLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  dateValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
    color: colors.text,
    marginTop: 2,
  },
});

export default MaintenanceScreen;
