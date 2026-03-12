import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import { Button, TextInput, Card, Title, Paragraph } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useQRConfig } from '../hooks/useQRConfig';

export const AuthScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const { config } = useQRConfig();

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor, completa todos los campos');
      return;
    }

    setIsLoading(true);

    try {
      // Aquí iría la lógica de autenticación
      // Por ahora, simulamos el login exitoso
      if (email === 'test@ciclopago.com' && password === 'Password123!') {
        Alert.alert('Éxito', 'Inicio de sesión exitoso');
        // navigation.navigate('Dashboard');
      } else {
        Alert.alert('Error', 'Credenciales inválidas');
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo completar la operación');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon name="account-balance-wallet" size={60} color="#FF6B35" />
        <Text style={styles.title}>CICLOPAGO</Text>
        {config && (
          <Text style={styles.serverInfo}>
            Servidor: {config.server}
          </Text>
        )}
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>
            {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </Title>

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            left={<TextInput.Icon icon="email" />}
          />

          <TextInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            secureTextEntry={secureTextEntry}
            style={styles.input}
            left={<TextInput.Icon icon="lock" />}
            right={
              <TextInput.Icon
                icon={secureTextEntry ? 'eye' : 'eye-off'}
                onPress={() => setSecureTextEntry(!secureTextEntry)}
              />
            }
          />

          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={isLoading}
            disabled={isLoading}
            style={styles.button}
            color="#FF6B35"
          >
            {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </Button>

          <Button
            mode="text"
            onPress={() => setIsLogin(!isLogin)}
            style={styles.linkButton}
            color="#FF6B35"
          >
            {isLogin 
              ? '¿No tienes cuenta? Regístrate' 
              : '¿Ya tienes cuenta? Inicia sesión'
            }
          </Button>
        </Card.Content>
      </Card>

      <View style={styles.footer}>
        <Text style={styles.demoText}>
          Usuario de prueba:
        </Text>
        <Text style={styles.demoCredentials}>
          Email: test@ciclopago.com
        </Text>
        <Text style={styles.demoCredentials}>
          Password: Password123!
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginTop: 10,
  },
  serverInfo: {
    fontSize: 12,
    color: '#666666',
    marginTop: 5,
  },
  card: {
    marginBottom: 20,
  },
  cardTitle: {
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
    paddingVertical: 8,
  },
  linkButton: {
    marginTop: 10,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
  demoText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 5,
    fontWeight: '600',
  },
  demoCredentials: {
    fontSize: 12,
    color: '#999999',
    fontFamily: 'monospace',
  },
});
