import { View, StyleSheet } from 'react-native';
import CustomButton from '../../components/CustomButton';
import { router } from 'expo-router';
import CustomTextInput from '../../components/CustomTextInput';
import KeyboardAwareScrollView from '../../components/KeyboardAwareScrollView';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import countries from '../../../assets/countries.json';

import {
  PersonalInfoSchema,
  useCheckoutForm,
  type PersonalInfo,
} from '../../contexts/CheckoutFormProvider';
import CustomPicker from '../../components/CustomPicker';
import CustomDateTimePicker from '../../components/CustomDateTimePicker';
import { spacing } from '../../theme/designSystem';

export default function PersonalDetailsForm() {
  const { setPersonalInfo, personalInfo } = useCheckoutForm();
  const form = useForm({
    resolver: zodResolver(PersonalInfoSchema),
    defaultValues: personalInfo,
  });

  const onNext = (data: PersonalInfo) => {
    setPersonalInfo(data);

    router.push('/checkout/payment');
  };
  return (
    <KeyboardAwareScrollView>
      <FormProvider {...form}>
        <CustomTextInput
          name="fullName"
          label="Full name"
          placeholder="Jhon Doe"
        />
        <CustomTextInput
          name="address"
          label="Address"
          placeholder="123 Main St"
        />
        <View style={styles.cityContainer}>
          <CustomTextInput
            name="city"
            label="City"
            placeholder="New York"
            containerStyle={styles.halfWidth}
          />
          <CustomTextInput
            name="postcode"
            label="Post code"
            placeholder="12345"
            containerStyle={styles.halfWidth}
          />
        </View>
        <CustomPicker
          name="country"
          label="Country"
          items={countries.map((country) => ({
            label: country.name,
            value: country.code,
          }))}
          placeholder="Select country"
        />
 

        <CustomTextInput
          name="phone"
          label="Phone number"
          placeholder="123-456-7890"
          keyboardType="phone-pad"
        />
        <CustomDateTimePicker name="birthDate" label="Birth date" />
        <CustomButton
          title="Next"
          style={styles.button}
          onPress={form.handleSubmit(onNext)}
        />
      </FormProvider>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  cityContainer: {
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
