import { ComponentProps } from 'react';
import { View, StyleSheet, Text, StyleProp, ViewStyle } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useController } from 'react-hook-form';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  sizes,
} from '../theme/designSystem';

type PickerItem = {
  label: string;
  value: string | number | null;
};

type CustomPickerProps = {
  label?: string;
  containerStyle?: StyleProp<ViewStyle>;
  name: string;
  items: PickerItem[];
  placeholder?: string;
} & Omit<ComponentProps<typeof Picker>, 'selectedValue' | 'onValueChange'>;

export default function CustomPicker({
  label,
  containerStyle,
  name,
  items,
  placeholder,
  ...pickerProps
}: CustomPickerProps) {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ name });

  const displayItems = placeholder ? [{ label: placeholder, value: null }, ...items] : items;
  const selectedValue = value ?? null;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[styles.pickerContainer, error ? styles.errorContainer : null]}
      >
        <Picker
          {...pickerProps}
          selectedValue={selectedValue}
          onValueChange={onChange}
          style={styles.picker}
          itemStyle={styles.pickerItem}
        >
          {displayItems.map((item, index) => (
            <Picker.Item
              key={item.value ?? `placeholder-${index}`}
              label={item.label}
              value={item.value}
            />
          ))}
        </Picker>
      </View>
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
  pickerContainer: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.base,
    minHeight: sizes.inputHeight,
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  errorContainer: {
    borderColor: colors.borderError,
  },
  picker: {
    color: colors.text,
  },
  pickerItem: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
  error: {
    color: colors.error,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    minHeight: spacing.base,
  },
});
