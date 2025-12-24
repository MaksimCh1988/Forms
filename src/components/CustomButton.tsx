import { ComponentProps, forwardRef, ReactNode } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  View,
  StyleProp,
  ViewStyle,
} from 'react-native';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  sizes,
  shadows,
} from '../theme/designSystem';

type CustomButton = {
  rightIcon?: ReactNode;
  title: string;
  style?: StyleProp<ViewStyle>;
} & ComponentProps<typeof Pressable>;

const CustomButton = forwardRef<View, CustomButton>(
  ({ rightIcon, title, style, ...pressableProps }, ref) => {
    return (
      <Pressable
        ref={ref}
        {...pressableProps}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          style,
        ]}
      >
        <Text style={styles.buttonText}>{title}</Text>
        {rightIcon && <View style={styles.rightIconContainer}>{rightIcon}</View>}
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    minHeight: sizes.buttonHeight,
    ...shadows.md,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: colors.textLight,
    fontWeight: typography.fontWeight.medium,
    fontSize: typography.fontSize.base,
    letterSpacing: typography.letterSpacing.widest,
  },
  rightIconContainer: {
    position: 'absolute',
    right: spacing.lg,
  },
});

export default CustomButton;
