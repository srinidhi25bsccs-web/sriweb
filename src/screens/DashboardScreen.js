import React from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const STATS = [
  { label: 'Total Vehicles', value: '48', accent: colors.primary },
  { label: 'Active Vehicles', value: '34', accent: colors.success },
  { label: 'Idle Vehicles', value: '9', accent: colors.warning },
  { label: 'Maintenance Due', value: '5', accent: colors.danger },
];

const SHORTCUTS = [
  { title: 'Vehicles', subtitle: 'Manage fleet assets', route: 'Vehicles', badge: 'VH' },
  { title: 'Trips', subtitle: 'Active & past routes', route: 'Trips', badge: 'TR' },
  { title: 'Fuel', subtitle: 'Logs & efficiency', route: 'Fuel', badge: 'FL' },
  { title: 'Tracking', subtitle: 'Live GPS map', route: 'Tracking', badge: 'GP' },
  { title: 'Reports', subtitle: 'Analytics & exports', route: 'Reports', badge: 'RP' },
];

const DashboardScreen = ({ navigation, onLogout }) => {
  const { user, logout } = useAuth();

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleLogoutPress = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out of FleetPulse?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            if (onLogout) {
              onLogout();
            }
          },
        },
      ]
    );
  };

  const handleShortcutPress = (route) => {
    if (navigation?.navigate) {
      navigation.navigate(route);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Greeting & Date */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              Hello, {user?.name || user?.email || 'Fleet Manager'}
            </Text>
            <Text style={styles.dateText}>{formattedDate}</Text>
          </View>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogoutPress}
            activeOpacity={0.8}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Fleet Overview Stat Cards */}
        <Text style={styles.sectionTitle}>Fleet Overview</Text>
        <View style={styles.statsGrid}>
          {STATS.map((item) => (
            <View
              key={item.label}
              style={[styles.statCard, { borderTopColor: item.accent }]}
            >
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Navigation Shortcuts */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.shortcutsList}>
          {SHORTCUTS.map((item) => (
            <TouchableOpacity
              key={item.route}
              style={styles.shortcutCard}
              activeOpacity={0.8}
              onPress={() => handleShortcutPress(item.route)}
            >
              <View style={styles.shortcutBadge}>
                <Text style={styles.shortcutBadgeText}>{item.badge}</Text>
              </View>
              <View style={styles.shortcutInfo}>
                <Text style={styles.shortcutTitle}>{item.title}</Text>
                <Text style={styles.shortcutSubtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  greeting: {
    fontSize: fonts.size['2xl'],
    fontWeight: fonts.weight.bold,
    color: colors.text,
  },
  dateText: {
    fontSize: fonts.size.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  logoutButton: {
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.danger,
    ...shadows.sm,
  },
  logoutText: {
    color: colors.danger,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
  },
  sectionTitle: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  statCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderTopWidth: 4,
    ...shadows.md,
  },
  statValue: {
    fontSize: fonts.size['2xl'],
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fonts.size.sm,
    color: colors.textMuted,
    fontWeight: fonts.weight.medium,
  },
  shortcutsList: {
    gap: spacing.sm,
  },
  shortcutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  shortcutBadge: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  shortcutBadgeText: {
    color: colors.card,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
  },
  shortcutInfo: {
    flex: 1,
  },
  shortcutTitle: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semibold,
    color: colors.text,
  },
  shortcutSubtitle: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  chevron: {
    fontSize: fonts.size.xl,
    color: colors.textMuted,
    fontWeight: fonts.weight.bold,
  },
});

export default DashboardScreen;
