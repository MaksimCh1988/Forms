import { useController } from 'react-hook-form';
import { View, Text, Switch, StyleSheet } from 'react-native';
import {
  colors,
  typography,
  spacing,
  sizes,
} from '../theme/designSystem';

type CustomSwitch = {
  name: string;
  label?: string;
};

export default function CustomSwitch({ name, label }: CustomSwitch) {
  const {
    field: { value, onChange },
  } = useController({ name });

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Switch
        style={styles.switch}
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.borderLight, true: colors.primary }}
        thumbColor={colors.background}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
    marginVertical: spacing.xs,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
  switch: {
    width: sizes.switchWidth,
    height: sizes.switchHeight,
  },
});
