import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { Linking } from 'expo-linking';

import { theme } from './src/theme';
import { QRConfigProvider } from './src/hooks/useQRConfig';
import { SplashScreen } from './src/screens/SplashScreen';
import { QRScannerScreen } from './src/screens/QRScannerScreen';
import { AuthScreen } from './src/screens/AuthScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';

const Stack = createNativeStackNavigator();

// Configuración de deep linking para QR codes
const linking = {
  prefixes: ['ciclopago://', 'https://ciclopago.app'],
  config: {
    screens: {
      QRScanner: 'scanner',
      Auth: 'auth',
      Dashboard: 'dashboard',
      Config: 'config',
    },
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <QRConfigProvider>
          <NavigationContainer linking={linking}>
            <StatusBar style="light" backgroundColor="#FF6B35" />
            <Stack.Navigator
              initialRouteName="Splash"
              screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
              }}
            >
              <Stack.Screen name="Splash" component={SplashScreen} />
              <Stack.Screen name="QRScanner" component={QRScannerScreen} />
              <Stack.Screen name="Auth" component={AuthScreen} />
              <Stack.Screen name="Dashboard" component={DashboardScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </QRConfigProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
