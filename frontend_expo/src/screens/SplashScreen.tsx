import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useQRConfig } from '../hooks/useQRConfig';

const { width, height } = Dimensions.get('window');

export const SplashScreen: React.FC = () => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const { isConfigured, isLoading } = useQRConfig();

  useEffect(() => {
    // Animación de entrada
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Navegar automáticamente después de 3 segundos
    const timer = setTimeout(() => {
      if (!isLoading) {
        // Aquí navegaríamos a la pantalla apropiada
        // navigation.navigate(isConfigured ? 'Auth' : 'QRScanner');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, isConfigured, isLoading]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Icon name="account-balance-wallet" size={80} color="#FF6B35" />
        <Text style={styles.logoText}>CICLOPAGO</Text>
        <Text style={styles.tagline}>Pagos Recurrentes Inteligentes</Text>
      </Animated.View>

      <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
        <Text style={styles.footerText}>Powered by Expo</Text>
        <View style={styles.statusContainer}>
          {isLoading ? (
            <Text style={styles.statusText}>Verificando configuración...</Text>
          ) : isConfigured ? (
            <Text style={styles.statusText}>Configurado ✓</Text>
          ) : (
            <Text style={styles.statusText}>Listo para configurar</Text>
          )}
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginTop: 10,
    marginBottom: 5,
  },
  tagline: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 10,
  },
  statusContainer: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
});
