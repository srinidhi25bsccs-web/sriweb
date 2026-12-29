import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const GpsVehicleIllustration = () => (
  <View style={styles.illustrationContainer}>
    {/* Outer GPS pulse ring */}
    <View style={styles.pulseRingOuter}>
      <View style={styles.pulseRingInner}>
        {/* GPS Pin */}
        <View style={styles.gpsPin}>
          <View style={styles.gpsPinDot} />
        </View>

        {/* Vehicle silhouette */}
        <View style={styles.vehicleWrapper}>
          <View style={styles.vehicleCabin} />
          <View style={styles.vehicleBody}>
            <View style={styles.vehicleHeadlight} />
          </View>
          <View style={styles.wheelsRow}>
            <View style={styles.wheel}>
              <View style={styles.wheelHub} />
            </View>
            <View style={styles.wheel}>
              <View style={styles.wheelHub} />
            </View>
          </View>
        </View>
      </View>
    </View>
  </View>
);

const WelcomeScreen = ({ onLogin, onRegister }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.container}>
        {/* Brand Header */}
        <View style={styles.header}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoBadgeText}>FP</Text>
          </View>
          <Text style={styles.brandName}>FleetPulse</Text>
        </View>

        {/* Center Illustration & Tagline */}
        <View style={styles.heroSection}>
          <GpsVehicleIllustration />
          <Text style={styles.tagline}>Smart Fleet Management Made Simple</Text>
          <Text style={styles.subtitle}>
            Track vehicles in real time, optimize routes, and keep your fleet
            moving with confidence.
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={onLogin}
          >
            <Text style={styles.primaryButtonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            activeOpacity={0.85}
            onPress={onRegister}
          >
            <Text style={styles.secondaryButtonText}>Register</Text>
          </TouchableOpacity>
        </View>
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
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    ...shadows.sm,
  },
  logoBadgeText: {
    color: colors.card,
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
  },
  brandName: {
    fontSize: fonts.size['2xl'],
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    letterSpacing: 0.5,
  },
  heroSection: {
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  illustrationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  pulseRingOuter: {
    width: 220,
    height: 220,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(0, 168, 232, 0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRingInner: {
    width: 170,
    height: 170,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(15, 76, 129, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  gpsPin: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    ...shadows.md,
  },
  gpsPinDot: {
    width: 12,
    height: 12,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
  },
  vehicleWrapper: {
    alignItems: 'center',
  },
  vehicleCabin: {
    width: 64,
    height: 26,
    backgroundColor: colors.primary,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
  },
  vehicleBody: {
    width: 112,
    height: 30,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: spacing.xs,
    ...shadows.md,
  },
  vehicleHeadlight: {
    width: 10,
    height: 8,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.warning,
  },
  wheelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 82,
    marginTop: -10,
  },
  wheel: {
    width: 22,
    height: 22,
    borderRadius: borderRadius.full,
    backgroundColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.card,
  },
  wheelHub: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.border,
  },
  tagline: {
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
    lineHeight: fonts.size.xl * fonts.lineHeight.tight,
  },
  subtitle: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.regular,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: fonts.size.sm * fonts.lineHeight.normal,
    maxWidth: 300,
  },
  actions: {
    gap: spacing.md,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },
  primaryButtonText: {
    color: colors.card,
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semibold,
  },
  secondaryButton: {
    backgroundColor: colors.card,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary,
    ...shadows.sm,
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semibold,
  },
});

export default WelcomeScreen;
