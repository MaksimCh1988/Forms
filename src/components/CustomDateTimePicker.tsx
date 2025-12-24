import { useState } from 'react';
import { useController } from 'react-hook-form';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StyleProp,
  ViewStyle,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  sizes,
} from '../theme/designSystem';

type CustomDateTimePicker = {
  name: string;
  label?: string;
  containerStyle?: StyleProp<ViewStyle>;
  placeholder?: string;
};

export default function CustomDateTimePicker({
  name,
  label,
  containerStyle,
  placeholder = 'Select a date',
}: CustomDateTimePicker) {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ name });

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date: Date) => {
    onChange(date);
    hideDatePicker();
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Pressable
        onPress={showDatePicker}
        style={({ pressed }) => [
          styles.dateButton,
          pressed && styles.dateButtonPressed,
          error && styles.errorInput,
        ]}
      >
        <Text style={[styles.dateText, !value && styles.placeholderText]}>
          {value?.toLocaleDateString() || placeholder}
        </Text>
      </Pressable>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
      <Text style={styles.error} numberOfLines={1}>
        {error?.message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.base,
    padding: spacing.base,
    justifyContent: 'center',
    minHeight: sizes.inputHeight,
  },
  dateButtonPressed: {
    opacity: 0.7,
  },
  dateText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
  placeholderText: {
    color: colors.textPlaceholder,
  },
  errorInput: {
    borderColor: colors.borderError,
  },
  error: {
    color: colors.error,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    minHeight: spacing.base,
  },
});
