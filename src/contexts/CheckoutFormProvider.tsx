import { createContext, PropsWithChildren, useState, useContext } from 'react';
import * as z from 'zod';
import { useRouter } from 'expo-router';

export const PersonalInfoSchema = z.object({
  fullName: z
    .string({ message: 'Full name is required!' })
    .min(2, { message: 'Full name must be longer than 1' }),
  address: z
    .string({ message: 'Address is required!' })
    .min(2, { message: 'Address must be longer than 1' }),
  city: z
    .string({ message: 'City is required!' })
    .min(2, { message: 'City must be longer than 1' }),
  postcode: z
    .string({ message: 'Postal code is required!' })
    .min(2, { message: 'Postal code must be longer than 1' }),
  phone: z
    .string({ message: 'Phone is required!' })
    .min(2, { message: 'Phone must be longer than 1' }),
  country: z
    .string({ message: 'Country is required!' })
    .min(2, { message: 'Country must be longer than 1' }),
  birthDate: z.date({ message: 'Birth date is required!' }),
});

export type PersonalInfo = z.infer<typeof PersonalInfoSchema>;

export const PaymentInfoSchema = z.object({
  cardNumber: z
    .string({ message: 'Card number is required!' })
    .min(12, { message: 'Card number must be 12 digits!' }),
  expirationDate: z
    .string({ message: 'Expiration date is required!' })
    .min(5, { message: 'Expiration date must be 5 characters long!' }),
  cvv: z
    .string({ message: 'CVV is required!' })
    .min(3, { message: 'CVV must be 3 digits!' }),
  saveCard: z.boolean().optional(),
  useSavedCard: z.boolean().optional(),
});

export type PaymentInfo = z.infer<typeof PaymentInfoSchema>;

type CheckoutFormContextType = {
  personalInfo: PersonalInfo | undefined;
  setPersonalInfo: (val: PersonalInfo | undefined) => void;
  paymentInfo: PaymentInfo | undefined;
  setPaymentInfo: (val: PaymentInfo | undefined) => void;
  onSubmit: () => void;
};

const CheckoutFormContext = createContext<CheckoutFormContextType>({
  personalInfo: undefined,
  setPersonalInfo: () => {},
  paymentInfo: undefined,
  setPaymentInfo: () => {},
  onSubmit: () => {},
});

export const useCheckoutForm = () => useContext(CheckoutFormContext);

export const CheckoutFormProvider = ({ children }: PropsWithChildren) => {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo | undefined>();
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo | undefined>();
  const router = useRouter();

  const onSubmit = () => {
    if (!personalInfo || !paymentInfo) {
      return;
    }

    setPersonalInfo(undefined);
    setPaymentInfo(undefined);
    router.dismissAll();
    router.back();
  };

  return (
    <CheckoutFormContext.Provider
      value={{
        personalInfo,
        setPersonalInfo,
        paymentInfo,
        setPaymentInfo,
        onSubmit,
      }}
    >
      {children}
    </CheckoutFormContext.Provider>
  );
};
