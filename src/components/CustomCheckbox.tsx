import Checkbox from 'expo-checkbox';
import { useController } from 'react-hook-form';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import {
  colors,
  typography,
  spacing,
  sizes,
} from '../theme/designSystem';

type CustomCheckbox = {
  name: string;
  label?: string;
};

export default function CustomCheckbox({ name, label }: CustomCheckbox) {
  const {
    field: { value, onChange },
  } = useController({ name });

  return (
    <Pressable
      style={styles.container}
      onPress={() => onChange(!value)}
      hitSlop={{
        top: spacing.base,
        bottom: spacing.base,
        left: spacing.base,
        right: spacing.base,
      }}
    >
      <Checkbox
        style={styles.checkbox}
        value={value}
        onValueChange={onChange}
        color={value ? colors.primary : undefined}
      />
      {label && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginVertical: spacing.xs,
  },
  checkbox: {
    width: sizes.checkboxSize,
    height: sizes.checkboxSize,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
});
