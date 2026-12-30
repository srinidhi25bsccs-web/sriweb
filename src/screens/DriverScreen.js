import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import theme from '../theme/theme';
import {
  validateEmail,
  validatePhone,
  validateRequired,
} from '../utils/validations';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const DRIVERS_STORAGE_KEY = '@fleetpulse_drivers';
const STATUS_OPTIONS = ['Active', 'On Trip', 'Off Duty'];

const INITIAL_DRIVERS = [
  {
    id: 'DRV-101',
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'rajesh.kumar@fleetpulse.com',
    assignedVehicle: 'KA-01-FP-4821',
    status: 'On Trip',
  },
  {
    id: 'DRV-102',
    name: 'Amit Sharma',
    phone: '+91 98234 56789',
    email: 'amit.sharma@fleetpulse.com',
    assignedVehicle: 'MH-12-FP-9034',
    status: 'Active',
  },
  {
    id: 'DRV-103',
    name: 'Suresh Babu',
    phone: '+91 97123 45678',
    email: 'suresh.babu@fleetpulse.com',
    assignedVehicle: 'TN-09-FP-2156',
    status: 'Off Duty',
  },
];

const STATUS_COLORS = {
  Active: colors.success,
  'On Trip': colors.secondary,
  'Off Duty': colors.textMuted,
};

const DriverScreen = () => {
  const [drivers, setDrivers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [assignedVehicle, setAssignedVehicle] = useState('');
  const [status, setStatus] = useState('Active');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadDrivers = async () => {
      try {
        const stored = await AsyncStorage.getItem(DRIVERS_STORAGE_KEY);
        if (stored) {
          setDrivers(JSON.parse(stored));
        } else {
          setDrivers(INITIAL_DRIVERS);
          await AsyncStorage.setItem(
            DRIVERS_STORAGE_KEY,
            JSON.stringify(INITIAL_DRIVERS)
          );
        }
      } catch (error) {
        console.error('Failed to load drivers:', error);
        setDrivers(INITIAL_DRIVERS);
      }
    };
    loadDrivers();
  }, []);

  const persistDrivers = async (nextDrivers) => {
    setDrivers(nextDrivers);
    await AsyncStorage.setItem(
      DRIVERS_STORAGE_KEY,
      JSON.stringify(nextDrivers)
    );
  };

  const filteredDrivers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return drivers;
    return drivers.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.phone.toLowerCase().includes(query) ||
        d.email.toLowerCase().includes(query) ||
        d.assignedVehicle.toLowerCase().includes(query)
    );
  }, [drivers, searchQuery]);

  const openAddModal = () => {
    setEditingDriver(null);
    setName('');
    setPhone('');
    setEmail('');
    setAssignedVehicle('');
    setStatus('Active');
    setErrors({});
    setModalVisible(true);
  };

  const openEditModal = (driver) => {
    setEditingDriver(driver);
    setName(driver.name);
    setPhone(driver.phone);
    setEmail(driver.email);
    setAssignedVehicle(driver.assignedVehicle);
    setStatus(driver.status);
    setErrors({});
    setModalVisible(true);
  };

  const validateForm = () => {
    const newErrors = {};
    const nameErr = validateRequired(name, 'Driver Name');
    const phoneErr = validatePhone(phone);
    const emailErr = validateEmail(email);
    const vehicleErr = validateRequired(assignedVehicle, 'Assigned Vehicle');

    if (nameErr) newErrors.name = nameErr;
    if (phoneErr) newErrors.phone = phoneErr;
    if (emailErr) newErrors.email = emailErr;
    if (vehicleErr) newErrors.assignedVehicle = vehicleErr;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    const payload = {
      id: editingDriver ? editingDriver.id : `DRV-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      assignedVehicle: assignedVehicle.trim().toUpperCase(),
      status,
    };

    const nextDrivers = editingDriver
      ? drivers.map((d) => (d.id === payload.id ? payload : d))
      : [payload, ...drivers];

    await persistDrivers(nextDrivers);
    setModalVisible(false);
  };

  const handleDelete = (driver) => {
    Alert.alert(
      'Delete Driver',
      `Remove ${driver.name} from FleetPulse?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const nextDrivers = drivers.filter((d) => d.id !== driver.id);
            await persistDrivers(nextDrivers);
          },
        },
      ]
    );
  };

  const renderDriverCard = ({ item }) => {
    const statusColor = STATUS_COLORS[item.status] || colors.textMuted;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.driverName}>{item.name}</Text>
            <Text style={styles.vehicleText}>
              Vehicle: {item.assignedVehicle}
            </Text>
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

        <Text style={styles.contactText}>{item.phone}</Text>
        <Text style={styles.contactText}>{item.email}</Text>

        <View style={styles.cardActions}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => openEditModal(item)}
          >
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDelete(item)}
          >
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search drivers..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
          <TouchableOpacity
            style={styles.addButton}
            onPress={openAddModal}
            activeOpacity={0.85}
          >
            <Text style={styles.addButtonText}>+ Add Driver</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredDrivers}
          keyExtractor={(item) => item.id}
          renderItem={renderDriverCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No drivers found.</Text>
          }
        />
      </View>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>
                {editingDriver ? 'Edit Driver' : 'Add Driver'}
              </Text>

              <InputField
                label="Driver Name"
                placeholder="Full name"
                value={name}
                onChangeText={setName}
                error={errors.name}
              />
              <InputField
                label="Phone"
                placeholder="+91 98765 43210"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                error={errors.phone}
              />
              <InputField
                label="Email"
                placeholder="driver@fleetpulse.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email}
              />
              <InputField
                label="Assigned Vehicle"
                placeholder="KA-01-FP-4821"
                value={assignedVehicle}
                onChangeText={setAssignedVehicle}
                autoCapitalize="characters"
                error={errors.assignedVehicle}
              />

              <Text style={styles.statusLabel}>Status</Text>
              <View style={styles.statusRow}>
                {STATUS_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[
                      styles.statusChip,
                      status === opt && styles.statusChipActive,
                    ]}
                    onPress={() => setStatus(opt)}
                  >
                    <Text
                      style={[
                        styles.statusChipText,
                        status === opt && styles.statusChipTextActive,
                      ]}
                    >
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <PrimaryButton title="Save Driver" onPress={handleSave} />
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  topBar: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    fontSize: fonts.size.sm,
    color: colors.text,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 3,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    ...shadows.sm,
  },
  addButtonText: {
    color: colors.card,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    marginTop: spacing.xl,
    fontSize: fonts.size.md,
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
    marginBottom: spacing.xs,
  },
  driverName: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
  },
  vehicleText: {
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
  contactText: {
    fontSize: fonts.size.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    marginTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  editButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  editButtonText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semibold,
    color: colors.primary,
  },
  deleteButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  deleteButtonText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semibold,
    color: colors.danger,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  statusLabel: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statusChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  statusChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  statusChipText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semibold,
    color: colors.textMuted,
  },
  statusChipTextActive: {
    color: colors.card,
  },
  cancelButton: {
    marginTop: spacing.sm,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semibold,
    color: colors.textMuted,
  },
});

export default DriverScreen;
