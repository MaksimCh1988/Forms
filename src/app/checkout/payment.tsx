import { View, StyleSheet, ScrollView } from 'react-native';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import { router } from 'expo-router';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  PaymentInfoSchema,
  useCheckoutForm,
  type PaymentInfo,
} from '../../contexts/CheckoutFormProvider';
import CustomCheckbox from '../../components/CustomCheckbox';
import CustomSwitch from '../../components/CustomSwitch';
import {
  colors,
  spacing,
  commonStyles,
} from '../../theme/designSystem';

export default function PaymentDetailsForm() {
  const { setPaymentInfo, paymentInfo } = useCheckoutForm();
  const form = useForm({
    resolver: zodResolver(PaymentInfoSchema),
    defaultValues: paymentInfo,
  });
  const onNext = (data: PaymentInfo) => {
    setPaymentInfo(data);
    router.push('/checkout/confirm');
  };
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <SafeAreaView edges={['bottom']} style={styles.safeArea}>
          <FormProvider {...form}>
            <CustomTextInput
              name="cardNumber"
              label="Card number"
              placeholder="1234 5678 9012 3456"
            />
            <View style={styles.dateCVVContainer}>
              <CustomTextInput
                name="expirationDate"
                label="Expiration date"
                placeholder="MM/YY"
                containerStyle={styles.halfWidth}
              />
              <CustomTextInput
                name="cvv"
                label="CVV"
                placeholder="123"
                keyboardType="numeric"
                containerStyle={styles.halfWidth}
              />
            </View>
            <CustomCheckbox name="saveCard" label="Save card" />
            <CustomSwitch name="useSavedCard" label="Use saved card" />
            <CustomButton
              title="Next"
              style={styles.button}
              onPress={form.handleSubmit(onNext)}
            />
          </FormProvider>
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
    gap: spacing.base,
  },
  safeArea: {
    flex: 1,
  },
  dateCVVContainer: {
    flexDirection: 'row',
    gap: spacing.base,
  },
  halfWidth: {
    flex: 1,
  },
  button: {
    marginTop: 'auto',
    marginBottom: spacing.xl,
  },
});
