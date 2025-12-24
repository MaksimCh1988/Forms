/**
 * Единая дизайн-система проекта
 * Содержит все цвета, типографику, отступы и размеры
 */

export const colors = {
  // Основные цвета
  primary: '#005055',
  primaryLight: '#006B72',
  primaryDark: '#003A3E',
  
  // Фоновые цвета
  background: '#FFFFFF',
  backgroundSecondary: '#F8F9FA',
  
  // Текстовые цвета
  text: '#005055',
  textSecondary: '#6B7280',
  textPlaceholder: '#9CA3AF',
  textLight: '#FFFFFF',
  
  // Состояния
  error: '#DC2626',
  errorLight: '#FEE2E2',
  success: '#10B981',
  warning: '#F59E0B',
  
  // Границы
  border: '#005055',
  borderLight: '#E5E7EB',
  borderError: '#DC2626',
  
  // Интерактивные элементы
  disabled: '#D1D5DB',
  disabledText: '#9CA3AF',
} as const;

export const typography = {
  // Размеры шрифтов
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
  },
  
  // Веса шрифтов
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  
  // Межбуквенные интервалы
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 1.5,
  },
  
  // Высоты строк
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const spacing = {
  // Базовые отступы (в пикселях)
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
} as const;

export const borderRadius = {
  sm: 6,
  md: 8,
  base: 10,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const sizes = {
  // Высоты элементов
  inputHeight: 48,
  buttonHeight: 56,
  stepIndicatorHeight: 30,
  
  // Ширины
  checkboxSize: 20,
  switchWidth: 40,
  switchHeight: 20,
  
  // Минимальные размеры
  minTouchTarget: 44,
} as const;

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;

// Готовые стили для часто используемых элементов
export const commonStyles = {
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.base,    
  },
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  spaceBetween: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
  },
} as const;

