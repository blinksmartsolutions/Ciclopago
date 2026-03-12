import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/services.dart';

import 'core/app.dart';
import 'core/config/firebase_options.dart';
import 'core/config/app_config.dart';
import 'core/error/error_handler.dart';
import 'core/di/injection_container.dart';

/// Punto de entrada principal de la aplicación CICLOPAGO
/// Configura Firebase, inyección de dependencias y manejo de errores
Future<void> main() async {
  // Asegurar que los bindings de Flutter estén inicializados
  WidgetsFlutterBinding.ensureInitialized();

  // Configurar orientación preferida
  await SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
  ]);

  // Configurar estilo de la barra de estado
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.dark,
      systemNavigationBarColor: Colors.white,
      systemNavigationBarIconBrightness: Brightness.dark,
    ),
  );

  try {
    // Inicializar Firebase con opciones configuradas
    await Firebase.initializeApp(
      options: DefaultFirebaseOptions.currentPlatform,
    );

    // Inicializar contenedor de inyección de dependencias
    await initializeDependencies();

    // Ejecutar aplicación con Riverpod
    runApp(
      const ProviderScope(
        child: CicloPagoApp(),
      ),
    );
  } catch (error, stackTrace) {
    // Manejar errores críticos de inicialización
    ErrorHandler.logError(
      error,
      stackTrace,
      'Fatal error during app initialization',
    );

    // Mostrar pantalla de error crítico
    runApp(
      MaterialApp(
        home: Scaffold(
          backgroundColor: Colors.white,
          body: Center(
            child: Padding(
              padding: const EdgeInsets.all(24.0),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(
                    Icons.error_outline,
                    color: Colors.red,
                    size: 64,
                  ),
                  const SizedBox(height: 16),
                  const Text(
                    'Error Crítico',
                    style: TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                      color: Colors.black87,
                    ),
                  ),
                  const SizedBox(height: 8),
                  const Text(
                    'No se pudo inicializar la aplicación. Por favor, reinicie.',
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      fontSize: 16,
                      color: Colors.black54,
                    ),
                  ),
                  const SizedBox(height: 24),
                  if (AppConfig.isDebugMode)
                    Text(
                      'Error: $error',
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        fontSize: 12,
                        color: Colors.grey,
                        fontFamily: 'monospace',
                      ),
                    ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
