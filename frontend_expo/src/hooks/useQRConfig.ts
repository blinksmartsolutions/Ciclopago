import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import * as Linking from 'expo-linking';

interface QRConfig {
  server: string;
  apiUrl: string;
  wsUrl?: string;
  env: 'dev' | 'prod';
  version: string;
  timestamp: string;
}

interface QRConfigContextType {
  config: QRConfig | null;
  isConfigured: boolean;
  parseQRCode: (qrData: string) => Promise<QRConfig | null>;
  applyConfig: (config: QRConfig) => Promise<void>;
  clearConfig: () => Promise<void>;
  isLoading: boolean;
}

const QRConfigContext = createContext<QRConfigContextType | undefined>(undefined);

export const QRConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<QRConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isConfigured = !!config;

  // Cargar configuración guardada al iniciar
  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const savedConfig = await SecureStore.getItemAsync('ciclopago_config');
      if (savedConfig) {
        const parsedConfig = JSON.parse(savedConfig);
        setConfig(parsedConfig);
      }
    } catch (error) {
      console.error('Error loading config:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const parseQRCode = async (qrData: string): Promise<QRConfig | null> => {
    try {
      const url = Linking.parse(qrData);
      
      if (url.scheme !== 'ciclopago') {
        return null;
      }

      if (url.path === 'config') {
        // Formato: ciclopago://config?server=192.168.1.100:3000&env=dev
        const queryParams = url.queryParams || {};
        
        const newConfig: QRConfig = {
          server: queryParams.server as string || '',
          apiUrl: queryParams.apiUrl as string || `http://${queryParams.server}`,
          wsUrl: queryParams.wsUrl as string || `ws://${queryParams.server}:3001`,
          env: (queryParams.env as string) || 'dev',
          version: queryParams.version as string || '1.0.0',
          timestamp: queryParams.timestamp as string || new Date().toISOString(),
        };

        // Validar configuración
        if (!newConfig.server) {
          throw new Error('Server URL is required');
        }

        return newConfig;
      }

      return null;
    } catch (error) {
      console.error('Error parsing QR code:', error);
      return null;
    }
  };

  const applyConfig = async (newConfig: QRConfig) => {
    try {
      // Guardar en almacenamiento seguro
      await SecureStore.setItemAsync('ciclopago_config', JSON.stringify(newConfig));
      
      // Actualizar estado
      setConfig(newConfig);
      
      console.log('Config applied successfully:', newConfig);
    } catch (error) {
      console.error('Error applying config:', error);
      throw error;
    }
  };

  const clearConfig = async () => {
    try {
      await SecureStore.deleteItemAsync('ciclopago_config');
      setConfig(null);
    } catch (error) {
      console.error('Error clearing config:', error);
    }
  };

  return (
    <QRConfigContext.Provider
      value={{
        config,
        isConfigured,
        parseQRCode,
        applyConfig,
        clearConfig,
        isLoading,
      }}
    >
      {children}
    </QRConfigContext.Provider>
  );
};

export const useQRConfig = () => {
  const context = useContext(QRConfigContext);
  if (context === undefined) {
    throw new Error('useQRConfig must be used within a QRConfigProvider');
  }
  return context;
};
