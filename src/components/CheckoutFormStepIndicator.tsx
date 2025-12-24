import { Link, useSegments } from 'expo-router';
import { View, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  colors,
  typography,
  spacing,
  sizes,
} from '../theme/designSystem';

const steps = [
  { key: 'personal', title: 'Personal' },
  { key: 'payment', title: 'Payment' },
  { key: 'confirm', title: 'Confirm' },
];

export default function CheckoutFormStepIndicator() {
  const segments = useSegments();
  const currentScreen = segments[segments.length - 1];
  const stepIndex = steps.findIndex((s) => s.key === currentScreen);

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      {steps.map((step, index) => {
        const isActive = stepIndex >= index;
        return (
          <View key={step.key} style={styles.stepContainer}>
            <View
              style={[
                styles.stepBorder,
                isActive ? styles.stepBorderActive : styles.stepBorderInactive,
              ]}
            />
            <Link href={`/checkout/${step.key}`} asChild>
              <Text
                style={[
                  styles.stepText,
                  isActive ? styles.stepTextActive : styles.stepTextInactive,
                ]}
              >
                {step.title}
              </Text>
            </Link>
          </View>
        );
      })}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.base,
    paddingBottom: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    minHeight: sizes.stepIndicatorHeight,
    backgroundColor: colors.background,
  },
  stepContainer: {
    flex: 1,  
  },
  stepBorder: {
    borderBottomWidth: 3,
    marginBottom: spacing.xs,
  },
  stepBorderActive: {
    borderColor: colors.primary,
  },
  stepBorderInactive: {
    borderColor: colors.borderLight,
  },
  stepText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
  },
  stepTextActive: {
    color: colors.primary,
  },
  stepTextInactive: {
    color: colors.textSecondary,
  },
});
