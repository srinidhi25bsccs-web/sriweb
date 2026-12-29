import React, { forwardRef } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius } = theme;

const InputField = forwardRef(
  (
    {
      label,
      error,
      rightLabel,
      onRightLabelPress,
      style,
      inputStyle,
      ...textInputProps
    },
    ref
  ) => {
    return (
      <View style={[styles.container, style]}>
        {label ? <Text style={styles.label}>{label}</Text> : null}
        <View style={[styles.inputWrapper, error && styles.inputWrapperError]}>
          <TextInput
            ref={ref}
            style={[styles.input, inputStyle]}
            placeholderTextColor={colors.textMuted}
            {...textInputProps}
          />
          {rightLabel ? (
            <TouchableOpacity
              onPress={onRightLabelPress}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={styles.rightAction}
            >
              <Text style={styles.rightActionText}>{rightLabel}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>
    );
  }
);

InputField.displayName = 'InputField';

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
  },
  inputWrapperError: {
    borderColor: colors.danger,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.sm + 4,
    fontSize: fonts.size.md,
    color: colors.text,
  },
  rightAction: {
    marginLeft: spacing.sm,
  },
  rightActionText: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semibold,
    color: colors.secondary,
  },
  errorText: {
    marginTop: spacing.xs,
    fontSize: fonts.size.xs,
    color: colors.danger,
  },
});

export default InputField;
