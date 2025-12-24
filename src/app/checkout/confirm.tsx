import { Text, View, StyleSheet, ScrollView } from 'react-native';
import CustomButton from '../../components/CustomButton';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCheckoutForm } from '../../contexts/CheckoutFormProvider';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  commonStyles,
} from '../../theme/designSystem';

export default function ConfirmForm() {
  const { personalInfo, paymentInfo, onSubmit } = useCheckoutForm();

  const formatKey = (key: string): string => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <SafeAreaView edges={['bottom']} style={styles.safeArea}>
          {personalInfo && (
            <View style={styles.dataContainer}>
              <View style={styles.dataContainerHeader}>
                <Text style={styles.title}>Personal</Text>
                <Link href={'/checkout'} asChild>
                  <Text style={styles.editLink}>Edit</Text>
                </Link>
              </View>
              {Object.entries(personalInfo).map(([key, value]) => (
                <View key={key} style={styles.dataRow}>
                  <Text style={styles.dataKey}>{formatKey(key)}:</Text>
                  <Text style={styles.dataValue}>
                    {value instanceof Date
                      ? value.toLocaleDateString()
                      : value?.toString()}
                  </Text>
                </View>
              ))}
            </View>
          )}
          {paymentInfo && (
            <View style={styles.dataContainer}>
              <View style={styles.dataContainerHeader}>
                <Text style={styles.title}>Payment</Text>
                <Link href={'/checkout/payment'} asChild>
                  <Text style={styles.editLink}>Edit</Text>
                </Link>
              </View>
              {Object.entries(paymentInfo).map(([key, value]) => {
                if (key === 'saveCard' || key === 'useSavedCard') {
                  return (
                    <View key={key} style={styles.dataRow}>
                      <Text style={styles.dataKey}>{formatKey(key)}:</Text>
                      <Text style={styles.dataValue}>
                        {value ? 'Yes' : 'No'}
                      </Text>
                    </View>
                  );
                }
                return (
                  <View key={key} style={styles.dataRow}>
                    <Text style={styles.dataKey}>{formatKey(key)}:</Text>
                    <Text style={styles.dataValue}>{value?.toString()}</Text>
                  </View>
                );
              })}
            </View>
          )}

          <CustomButton
            title="Submit"
            onPress={onSubmit}
            style={styles.button}
          />
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...commonStyles.container,
  },
  scrollView: {
    flex: 1,
    backgroundColor: colors.background,   
  },
  scrollContent: {
    flexGrow: 1,
    gap: spacing.lg,
  },
  safeArea: {
    flex: 1,
  },
  dataContainer: {
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: spacing.base,
    borderRadius: borderRadius.base,
    gap: spacing.xs,
    backgroundColor: colors.backgroundSecondary,
    marginBottom: spacing.xl,
  },
  dataContainerHeader: {
    ...commonStyles.spaceBetween,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
  },
  editLink: {
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
    fontSize: typography.fontSize.sm,
  },
  dataRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  dataKey: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.textSecondary,
    minWidth: 100,
  },
  dataValue: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.normal,
    color: colors.text,
    flex: 1,
  },
  button: {
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
});
