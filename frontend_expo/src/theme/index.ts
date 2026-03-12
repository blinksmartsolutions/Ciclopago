import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#FF6B35',
    secondary: '#4A90E2',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    onSurface: '#333333',
    onBackground: '#333333',
    text: '#333333',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    error: '#DC3545',
    onError: '#FFFFFF',
    success: '#28A745',
    onSuccess: '#FFFFFF',
    outline: '#E0E0E0',
    outlineVariant: '#F0F0F0',
  },
  fonts: {
    ...MD3LightTheme.fonts,
    headlineLarge: {
      ...MD3LightTheme.fonts.headlineLarge,
      fontSize: 32,
      fontWeight: 'bold',
    },
    headlineMedium: {
      ...MD3LightTheme.fonts.headlineMedium,
      fontSize: 24,
      fontWeight: '600',
    },
    bodyLarge: {
      ...MD3LightTheme.fonts.bodyLarge,
      fontSize: 16,
    },
    bodyMedium: {
      ...MD3LightTheme.fonts.bodyMedium,
      fontSize: 14,
    },
  },
  roundness: 12,
  elevation: {
    ...MD3LightTheme.elevation,
    level0: {
      ...MD3LightTheme.elevation.level0,
      shadowColor: '#000000',
      shadowOpacity: 0.1,
    },
    level1: {
      ...MD3LightTheme.elevation.level1,
      shadowColor: '#000000',
      shadowOpacity: 0.15,
    },
    level2: {
      ...MD3LightTheme.elevation.level2,
      shadowColor: '#000000',
      shadowOpacity: 0.2,
    },
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#FF6B35',
    secondary: '#4A90E2',
    background: '#121212',
    surface: '#1E1E1E',
    onSurface: '#FFFFFF',
    onBackground: '#FFFFFF',
    text: '#FFFFFF',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  },
};
