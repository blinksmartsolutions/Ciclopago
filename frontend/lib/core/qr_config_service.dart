import 'dart:convert';
import 'package:flutter/services.dart';
import 'package:qr_scanner/qr_scanner.dart';
import 'package:url_launcher/url_launcher.dart';

/// Servicio para manejar configuración vía códigos QR
/// Permite configurar la app escaneando códigos QR personalizados
class QRConfigService {
  static const String _scheme = 'ciclopago';
  
  /// Analiza un código QR y extrae la configuración
  static Future<QRConfigData?> parseQRCode(String qrData) async {
    try {
      final uri = Uri.parse(qrData);
      
      if (uri.scheme != _scheme) {
        return null;
      }
      
      switch (uri.host) {
        case 'config':
          return _parseConfigQR(uri);
        case 'download':
          return _parseDownloadQR(uri);
        default:
          return null;
      }
    } catch (e) {
      print('Error parsing QR code: $e');
      return null;
    }
  }
  
  /// Parsea QR de configuración
  static QRConfigData _parseConfigQR(Uri uri) {
    final dataParam = uri.queryParameters['data'];
    if (dataParam != null) {
      // Formato: ciclopago://config?data={json}
      final jsonData = jsonDecode(dataParam);
      return QRConfigData.fromJson(jsonData);
    } else {
      // Formato: ciclopago://config?server=192.168.1.100:3000&env=dev
      return QRConfigData(
        server: uri.queryParameters['server'] ?? '',
        apiUrl: uri.queryParameters['api_url'] ?? '',
        wsUrl: uri.queryParameters['ws_url'] ?? '',
        env: uri.queryParameters['env'] ?? 'dev',
        version: uri.queryParameters['version'] ?? '1.0.0',
        timestamp: DateTime.now().toIso8601String(),
      );
    }
  }
  
  /// Parsea QR de descarga
  static QRConfigData _parseDownloadQR(Uri uri) {
    return QRConfigData(
      downloadUrl: uri.queryParameters['url'] ?? '',
      version: uri.queryParameters['version'] ?? '1.0.0',
      type: QRConfigType.download,
      timestamp: DateTime.now().toIso8601String(),
    );
  }
  
  /// Escanea un código QR usando la cámara
  static Future<String?> scanQRCode() async {
    try {
      // Usar plugin de escáner QR
      final qrData = await QrScanner.scan();
      return qrData;
    } catch (e) {
      print('Error scanning QR: $e');
      return null;
    }
  }
  
  /// Abre una URL (para descarga de APK)
  static Future<bool> launchURL(String url) async {
    try {
      final uri = Uri.parse(url);
      return await launchUrl(uri, mode: LaunchMode.externalApplication);
    } catch (e) {
      print('Error launching URL: $e');
      return false;
    }
  }
  
  /// Valida si una configuración es válida
  static bool isValidConfig(QRConfigData config) {
    switch (config.type) {
      case QRConfigType.config:
        return config.server.isNotEmpty && 
               config.apiUrl.isNotEmpty;
      case QRConfigType.download:
        return config.downloadUrl.isNotEmpty;
    }
  }
  
  /// Aplica la configuración al sistema
  static Future<void> applyConfig(QRConfigData config) async {
    if (config.type == QRConfigType.config) {
      // Guardar configuración en almacenamiento seguro
      await _saveConfigToStorage(config);
      
      // Reiniciar la app con nueva configuración
      await _restartApp();
    }
  }
  
  /// Guarda configuración en almacenamiento seguro
  static Future<void> _saveConfigToStorage(QRConfigData config) async {
    // Aquí usaríamos flutter_secure_storage
    // Por ahora, simulamos el guardado
    print('Saving config: ${config.toJson()}');
  }
  
  /// Reinicia la aplicación
  static Future<void> _restartApp() async {
    // Aquí usaríamos un método para reiniciar la app
    // Por ejemplo, usando flutter_restart o similar
    print('Restarting app with new config...');
  }
}

/// Datos de configuración extraídos del QR
class QRConfigData {
  final String? server;
  final String? apiUrl;
  final String? wsUrl;
  final String? env;
  final String? version;
  final String? timestamp;
  final String? downloadUrl;
  final QRConfigType type;
  
  QRConfigData({
    this.server,
    this.apiUrl,
    this.wsUrl,
    this.env,
    this.version,
    this.timestamp,
    this.downloadUrl,
    this.type = QRConfigType.config,
  });
  
  factory QRConfigData.fromJson(Map<String, dynamic> json) {
    return QRConfigData(
      server: json['server'],
      apiUrl: json['api_url'],
      wsUrl: json['ws_url'],
      env: json['env'],
      version: json['version'],
      timestamp: json['timestamp'],
      downloadUrl: json['download_url'],
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'server': server,
      'api_url': apiUrl,
      'ws_url': wsUrl,
      'env': env,
      'version': version,
      'timestamp': timestamp,
      'download_url': downloadUrl,
    };
  }
  
  @override
  String toString() {
    return 'QRConfigData(${toJson()})';
  }
}

/// Tipos de configuración QR
enum QRConfigType {
  config,
  download,
}
