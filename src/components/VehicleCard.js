import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const STATUS_STYLES = {
  Active: {
    bg: 'rgba(16, 185, 129, 0.12)',
    text: colors.success,
  },
  Idle: {
    bg: 'rgba(245, 158, 11, 0.12)',
    text: colors.warning,
  },
  Maintenance: {
    bg: 'rgba(239, 68, 68, 0.12)',
    text: colors.danger,
  },
};

const VehicleCard = ({ vehicle, onPress }) => {
  const statusStyle = STATUS_STYLES[vehicle.status] || {
    bg: 'rgba(100, 116, 139, 0.12)',
    text: colors.textMuted,
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={onPress ? 0.8 : 1}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={styles.regNumber}>{vehicle.registrationNumber}</Text>
          <Text style={styles.model}>
            {vehicle.model} • {vehicle.type}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
          <Text style={[styles.statusText, { color: statusStyle.text }]}>
            {vehicle.status}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Driver</Text>
          <Text style={styles.detailValue}>{vehicle.driver}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Location</Text>
          <Text style={styles.detailValue} numberOfLines={1}>
            {vehicle.location}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  regNumber: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
  },
  model: {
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
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm + 2,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.medium,
    color: colors.text,
  },
});

export default VehicleCard;
