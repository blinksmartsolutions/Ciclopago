import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { useQRConfig } from '../hooks/useQRConfig';
import { Button, Card, Title, Paragraph } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

export const QRScannerScreen: React.FC = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { parseQRCode, applyConfig, isConfigured, config } = useQRConfig();

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ type, data }: { type: string; data: string }) => {
    if (scanned || isProcessing) return;

    setScanned(true);
    setIsProcessing(true);

    try {
      console.log('QR Code scanned:', data);
      
      const qrConfig = await parseQRCode(data);
      
      if (!qrConfig) {
        Alert.alert(
          'Código QR Inválido',
          'Este código QR no es válido para CICLOPAGO. Por favor, escanea el código QR de configuración generado por el backend.',
          [
            { text: 'OK', onPress: () => setScanned(false) }
          ]
        );
        return;
      }

      // Mostrar confirmación
      Alert.alert(
        'Configuración Detectada',
        `Servidor: ${qrConfig.server}\nAmbiente: ${qrConfig.env}\n\n¿Deseas aplicar esta configuración?`,
        [
          {
            text: 'Cancelar',
            onPress: () => setScanned(false),
            style: 'cancel'
          },
          {
            text: 'Aplicar',
            onPress: async () => {
              try {
                await applyConfig(qrConfig);
                Alert.alert(
                  'Éxito',
                  'Configuración aplicada correctamente. La app se reiniciará con la nueva configuración.',
                  [
                    {
                      text: 'OK',
                      onPress: () => {
                        // Navegar a la pantalla de auth
                        // Aquí podrías usar navigation.navigate('Auth')
                      }
                    }
                  ]
                );
              } catch (error) {
                Alert.alert(
                  'Error',
                  'No se pudo aplicar la configuración. Por favor, intenta de nuevo.',
                  [{ text: 'OK', onPress: () => setScanned(false) }]
                );
              }
            }
          }
        ]
      );
    } catch (error) {
      console.error('Error processing QR:', error);
      Alert.alert(
        'Error',
        'No se pudo procesar el código QR. Por favor, intenta de nuevo.',
        [{ text: 'OK', onPress: () => setScanned(false) }]
      );
    } finally {
      setIsProcessing(false);
    }
  };

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.message}>Solicitando permiso de cámara...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Icon name="camera-alt-off" size={80} color="#FF6B35" />
        <Text style={styles.title}>Permiso de Cámara Denegado</Text>
        <Text style={styles.message}>
          CICLOPAGO necesita acceso a la cámara para escanear códigos QR de configuración.
        </Text>
        <Button
          mode="contained"
          onPress={() => Linking.openSettings()}
          style={styles.button}
          color="#FF6B35"
        >
          Abrir Configuración
        </Button>
      </View>
    );
  }

  if (isConfigured && config) {
    return (
      <View style={styles.container}>
        <Icon name="check-circle" size={80} color="#28A745" />
        <Text style={styles.title}>Configuración Completa</Text>
        <Card style={styles.configCard}>
          <Card.Content>
            <Title>Configuración Actual</Title>
            <Paragraph>Servidor: {config.server}</Paragraph>
            <Paragraph>Ambiente: {config.env}</Paragraph>
            <Paragraph>Versión: {config.version}</Paragraph>
          </Card.Content>
        </Card>
        <Button
          mode="outlined"
          onPress={() => {
            // Limpiar configuración y volver a escanear
            // clearConfig();
            setScanned(false);
          }}
          style={styles.button}
        >
          Escanear Nuevo QR
        </Button>
        <Button
          mode="contained"
          onPress={() => {
            // Navegar a auth o dashboard
            // navigation.navigate('Auth');
          }}
          style={styles.button}
          color="#FF6B35"
        >
          Continuar
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escanear Código QR</Text>
      <Text style={styles.message}>
        Escanea el código QR de configuración generado por el backend de CICLOPAGO
      </Text>

      <View style={styles.cameraContainer}>
        <CameraView
          style={styles.camera}
          barcodeScannerSettings={{
            barcodeTypes: [BarCodeScanner.Constants.BarCodeType.qr],
          }}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        />
        {isProcessing && (
          <View style={styles.processingOverlay}>
            <ActivityIndicator size="large" color="#FF6B35" />
            <Text style={styles.processingText}>Procesando configuración...</Text>
          </View>
        )}
        <View style={styles.scanFrame} />
      </View>

      {scanned && !isProcessing && (
        <Button
          mode="contained"
          onPress={() => setScanned(false)}
          style={styles.button}
          color="#FF6B35"
        >
          Escanear Otro Código
        </Button>
      )}

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          💡 Asegúrate que el código QR sea generado por el backend de CICLOPAGO
        </Text>
        <Text style={styles.infoText}>
          📡 Tu teléfono y PC deben estar en la misma red WiFi
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  cameraContainer: {
    width: 250,
    height: 250,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#FF6B35',
  },
  camera: {
    flex: 1,
  },
  scanFrame: {
    position: 'absolute',
    top: 50,
    left: 50,
    right: 50,
    bottom: 50,
    borderWidth: 2,
    borderColor: 'rgba(255, 107, 53, 0.5)',
    borderRadius: 10,
  },
  processingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#FF6B35',
    fontWeight: '600',
  },
  button: {
    width: 200,
    marginTop: 10,
  },
  configCard: {
    width: '100%',
    marginBottom: 20,
  },
  infoContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 5,
  },
});
