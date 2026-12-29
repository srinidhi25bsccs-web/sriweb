import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import theme from '../theme/theme';
import { validateRequired } from '../utils/validations';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const STATUS_OPTIONS = ['Active', 'Idle', 'Maintenance'];

const AddVehicleScreen = ({ navigation, route, onSave, onCancel }) => {
  const existingVehicle = route?.params?.vehicle;
  const isEditing = Boolean(existingVehicle);

  const [registrationNumber, setRegistrationNumber] = useState(
    existingVehicle?.registrationNumber || ''
  );
  const [model, setModel] = useState(existingVehicle?.model || '');
  const [type, setType] = useState(existingVehicle?.type || '');
  const [fuelType, setFuelType] = useState(existingVehicle?.fuelType || '');
  const [driver, setDriver] = useState(existingVehicle?.driver || '');
  const [status, setStatus] = useState(existingVehicle?.status || 'Active');
  const [errors, setErrors] = useState({});

  const modelRef = useRef(null);
  const typeRef = useRef(null);
  const fuelTypeRef = useRef(null);
  const driverRef = useRef(null);

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const regError = validateRequired(registrationNumber, 'Registration Number');
    const modelError = validateRequired(model, 'Model');
    const typeError = validateRequired(type, 'Type');
    const fuelError = validateRequired(fuelType, 'Fuel Type');
    const driverError = validateRequired(driver, 'Assigned Driver');

    if (regError) newErrors.registrationNumber = regError;
    if (modelError) newErrors.model = modelError;
    if (typeError) newErrors.type = typeError;
    if (fuelError) newErrors.fuelType = fuelError;
    if (driverError) newErrors.driver = driverError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const vehicleData = {
      id: existingVehicle?.id || `VEH-${Date.now()}`,
      registrationNumber: registrationNumber.trim().toUpperCase(),
      model: model.trim(),
      type: type.trim(),
      fuelType: fuelType.trim(),
      driver: driver.trim(),
      status,
      location: existingVehicle?.location || 'Depot',
      lastUpdated: 'Just now',
    };

    if (onSave) {
      onSave(vehicleData, isEditing);
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>
            {isEditing ? 'Edit Vehicle' : 'Add New Vehicle'}
          </Text>

          <View style={styles.card}>
            <InputField
              label="Registration Number"
              placeholder="KA-01-FP-1234"
              value={registrationNumber}
              onChangeText={(text) => {
                setRegistrationNumber(text);
                clearError('registrationNumber');
              }}
              error={errors.registrationNumber}
              autoCapitalize="characters"
              returnKeyType="next"
              onSubmitEditing={() => modelRef.current?.focus()}
            />

            <InputField
              ref={modelRef}
              label="Model"
              placeholder="Tata Prima 5530.S"
              value={model}
              onChangeText={(text) => {
                setModel(text);
                clearError('model');
              }}
              error={errors.model}
              returnKeyType="next"
              onSubmitEditing={() => typeRef.current?.focus()}
            />

            <InputField
              ref={typeRef}
              label="Type"
              placeholder="Heavy Truck, Cargo Van..."
              value={type}
              onChangeText={(text) => {
                setType(text);
                clearError('type');
              }}
              error={errors.type}
              returnKeyType="next"
              onSubmitEditing={() => fuelTypeRef.current?.focus()}
            />

            <InputField
              ref={fuelTypeRef}
              label="Fuel Type"
              placeholder="Diesel, Electric, CNG..."
              value={fuelType}
              onChangeText={(text) => {
                setFuelType(text);
                clearError('fuelType');
              }}
              error={errors.fuelType}
              returnKeyType="next"
              onSubmitEditing={() => driverRef.current?.focus()}
            />

            <InputField
              ref={driverRef}
              label="Assigned Driver"
              placeholder="Driver full name"
              value={driver}
              onChangeText={(text) => {
                setDriver(text);
                clearError('driver');
              }}
              error={errors.driver}
              autoCapitalize="words"
              returnKeyType="done"
            />

            <Text style={styles.statusLabel}>Status</Text>
            <View style={styles.statusRow}>
              {STATUS_OPTIONS.map((option) => {
                const isSelected = status === option;
                return (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.statusChip,
                      isSelected && styles.statusChipSelected,
                    ]}
                    onPress={() => setStatus(option)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.statusChipText,
                        isSelected && styles.statusChipTextSelected,
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.actions}>
              <PrimaryButton
                title={isEditing ? 'Update Vehicle' : 'Save Vehicle'}
                onPress={handleSave}
              />
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancel}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  heading: {
    fontSize: fonts.size['2xl'],
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.md,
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
    backgroundColor: colors.background,
  },
  statusChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  statusChipText: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
    color: colors.textMuted,
  },
  statusChipTextSelected: {
    color: colors.card,
  },
  actions: {
    gap: spacing.sm,
  },
  cancelButton: {
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  cancelText: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semibold,
    color: colors.textMuted,
  },
});

export default AddVehicleScreen;
