import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:permission_handler/permission_handler.dart';

import '../../../../core/qr_config_service.dart';
import '../../../../theme/app_colors.dart';
import '../../../../theme/app_spacing.dart';
import '../../../../shared/widgets/ciclopago_logo.dart';

/// Página para escanear códigos QR de configuración
/// Permite configurar la app escaneando códigos QR generados por el backend
class QRScannerPage extends ConsumerStatefulWidget {
  const QRScannerPage({super.key});

  @override
  ConsumerState<QRScannerPage> createState() => _QRScannerPageState();
}

class _QRScannerPageState extends ConsumerState<QRScannerPage>
    with SingleTickerProviderStateMixin {
  bool _isScanning = false;
  bool _hasPermission = false;
  String? _lastScannedData;
  QRConfigData? _lastConfig;
  bool _isProcessing = false;

  late AnimationController _animationController;
  late Animation<double> _scanAnimation;

  @override
  void initState() {
    super.initState();
    _initializeAnimations();
    _checkCameraPermission();
  }

  @override
  void dispose() {
    _animationController.dispose();
    super.dispose();
  }

  void _initializeAnimations() {
    _animationController = AnimationController(
      duration: const Duration(seconds: 2),
      vsync: this,
    );

    _scanAnimation = Tween<double>(
      begin: -1.0,
      end: 1.0,
    ).animate(CurvedAnimation(
      parent: _animationController,
      curve: Curves.easeInOut,
    ));

    _animationController.repeat(reverse: true);
  }

  /// Verificar permisos de cámara
  Future<void> _checkCameraPermission() async {
    final status = await Permission.camera.status;
    
    if (status.isGranted) {
      setState(() {
        _hasPermission = true;
      });
    } else if (status.isDenied) {
      final result = await Permission.camera.request();
      setState(() {
        _hasPermission = result.isGranted;
      });
    } else if (status.isPermanentlyDenied) {
      _showPermissionDialog();
    }
  }

  /// Mostrar diálogo para solicitar permiso manualmente
  void _showPermissionDialog() {
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (context) => AlertDialog(
        title: const Text('Permiso de Cámara Requerido'),
        content: const Text(
          'CICLOPAGO necesita acceso a la cámara para escanear códigos QR de configuración. '
          'Por favor, habilita el permiso en la configuración de tu teléfono.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Cancelar'),
          ),
          TextButton(
            onPressed: () {
              Navigator.of(context).pop();
              openAppSettings();
            },
            child: const Text('Configuración'),
          ),
        ],
      ),
    );
  }

  /// Iniciar escaneo de QR
  Future<void> _startQRScan() async {
    if (!_hasPermission) {
      await _checkCameraPermission();
      return;
    }

    setState(() {
      _isScanning = true;
      _isProcessing = true;
    });

    try {
      final qrData = await QRConfigService.scanQRCode();
      
      if (qrData != null) {
        setState(() {
          _lastScannedData = qrData;
        });
        
        await _processQRData(qrData);
      } else {
        _showErrorSnackBar('No se pudo leer el código QR');
      }
    } catch (e) {
      _showErrorSnackBar('Error al escanear: $e');
    } finally {
      setState(() {
        _isScanning = false;
        _isProcessing = false;
      });
    }
  }

  /// Procesar datos del QR escaneado
  Future<void> _processQRData(String qrData) async {
    try {
      final config = await QRConfigService.parseQRCode(qrData);
      
      if (config == null) {
        _showErrorSnackBar('Código QR no válido para CICLOPAGO');
        return;
      }

      if (!QRConfigService.isValidConfig(config)) {
        _showErrorSnackBar('Configuración inválida en el código QR');
        return;
      }

      setState(() {
        _lastConfig = config;
      });

      // Mostrar diálogo de confirmación
      _showConfigConfirmationDialog(config);
    } catch (e) {
      _showErrorSnackBar('Error al procesar configuración: $e');
    }
  }

  /// Mostrar diálogo de confirmación de configuración
  void _showConfigConfirmationDialog(QRConfigData config) {
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (context) => AlertDialog(
        title: const Text('Configuración Detectada'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (config.type == QRConfigType.config) ...[
              const Text('Se detectó una configuración para CICLOPAGO:'),
              const SizedBox(height: 8),
              _buildConfigInfo('Servidor:', config.server ?? 'N/A'),
              _buildConfigInfo('API:', config.apiUrl ?? 'N/A'),
              _buildConfigInfo('Ambiente:', config.env ?? 'N/A'),
              _buildConfigInfo('Versión:', config.version ?? 'N/A'),
            ] else if (config.type == QRConfigType.download) ...[
              const Text('Se detectó una descarga para CICLOPAGO:'),
              const SizedBox(height: 8),
              _buildConfigInfo('URL:', config.downloadUrl ?? 'N/A'),
              _buildConfigInfo('Versión:', config.version ?? 'N/A'),
            ],
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Cancelar'),
          ),
          if (config.type == QRConfigType.config)
            ElevatedButton(
              onPressed: () {
                Navigator.of(context).pop();
                _applyConfig(config);
              },
              child: const Text('Aplicar Config'),
            ),
          if (config.type == QRConfigType.download)
            ElevatedButton(
              onPressed: () {
                Navigator.of(context).pop();
                _downloadApp(config);
              },
              child: const Text('Descargar'),
            ),
        ],
      ),
    );
  }

  /// Construir información de configuración
  Widget _buildConfigInfo(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 2),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            width: 80,
            child: Text(
              label,
              style: const TextStyle(
                fontWeight: FontWeight.w600,
                color: AppColors.textSecondary,
              ),
            ),
          ),
          Expanded(
            child: Text(
              value,
              style: const TextStyle(
                color: AppColors.textPrimary,
              ),
            ),
          ),
        ],
      ),
    );
  }

  /// Aplicar configuración
  Future<void> _applyConfig(QRConfigData config) async {
    try {
      await QRConfigService.applyConfig(config);
      _showSuccessSnackBar('Configuración aplicada correctamente');
      
      // Navegar al login o dashboard
      Navigator.of(context).pushReplacementNamed('/auth');
    } catch (e) {
      _showErrorSnackBar('Error al aplicar configuración: $e');
    }
  }

  /// Descargar aplicación
  Future<void> _downloadApp(QRConfigData config) async {
    try {
      final success = await QRConfigService.launchURL(config.downloadUrl!);
      
      if (success) {
        _showSuccessSnackBar('Iniciando descarga...');
      } else {
        _showErrorSnackBar('No se pudo abrir la URL de descarga');
      }
    } catch (e) {
      _showErrorSnackBar('Error al descargar: $e');
    }
  }

  /// Mostrar snackbar de éxito
  void _showSuccessSnackBar(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: AppColors.success,
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  /// Mostrar snackbar de error
  void _showErrorSnackBar(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: AppColors.error,
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        title: const Text('Configurar con QR'),
        backgroundColor: AppColors.background,
        foregroundColor: AppColors.textPrimary,
        elevation: 0,
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(AppSpacing.large),
          child: Column(
            children: [
              // Logo y título
              const CicloPagoLogo(showText: true, size: 80),
              const SizedBox(height: AppSpacing.large),
              
              const Text(
                'Configuración Rápida',
                style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                  color: AppColors.textPrimary,
                ),
              ),
              const SizedBox(height: AppSpacing.small),
              
              const Text(
                'Escanea el código QR generado por el backend para configurar automáticamente la aplicación',
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontSize: 16,
                  color: AppColors.textSecondary,
                ),
              ),
              
              const Spacer(flex: 2),
              
              // Área de escaneo
              if (_hasPermission) ...[
                Container(
                  width: 250,
                  height: 250,
                  decoration: BoxDecoration(
                    border: Border.all(
                      color: AppColors.primary,
                      width: 3,
                    ),
                    borderRadius: BorderRadius.circular(AppSpacing.radiusLarge),
                  ),
                  child: Stack(
                    children: [
                      // Línea de escaneo animada
                      if (_isScanning)
                        AnimatedBuilder(
                          animation: _scanAnimation,
                          builder: (context, child) {
                            return Positioned(
                              top: 125 + (125 * _scanAnimation.value),
                              left: 0,
                              right: 0,
                              child: Container(
                                height: 2,
                                color: AppColors.primary,
                              ),
                            );
                          },
                        ),
                      
                      // Icono de cámara o procesando
                      Center(
                        child: _isProcessing
                            ? const CircularProgressIndicator(
                                color: AppColors.primary,
                              )
                            : Icon(
                                Icons.qr_code_scanner,
                                size: 80,
                                color: AppColors.primary.withOpacity(0.3),
                              ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: AppSpacing.large),
                
                // Botón de escaneo
                ElevatedButton.icon(
                  onPressed: _isScanning ? null : _startQRScan,
                  icon: const Icon(Icons.qr_code_scanner),
                  label: Text(_isScanning ? 'Escaneando...' : 'Escanear QR'),
                  style: ElevatedButton.styleFrom(
                    minimumSize: const Size(200, 48),
                    backgroundColor: AppColors.primary,
                    foregroundColor: AppColors.textOnPrimary,
                  ),
                ),
              ] else ...[
                // Sin permiso de cámara
                Container(
                  width: 200,
                  height: 200,
                  decoration: BoxDecoration(
                    color: AppColors.errorLight,
                    borderRadius: BorderRadius.circular(AppSpacing.radiusLarge),
                  ),
                  child: const Icon(
                    Icons.camera_alt_outlined,
                    size: 80,
                    color: AppColors.error,
                  ),
                ),
                const SizedBox(height: AppSpacing.large),
                
                const Text(
                  'Se requiere permiso de cámara',
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w600,
                    color: AppColors.error,
                  ),
                ),
                const SizedBox(height: AppSpacing.medium),
                
                const Text(
                  'CICLOPAGO necesita acceso a la cámara para escanear códigos QR',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    fontSize: 16,
                    color: AppColors.textSecondary,
                  ),
                ),
                const SizedBox(height: AppSpacing.large),
                
                ElevatedButton.icon(
                  onPressed: _checkCameraPermission,
                  icon: const Icon(Icons.settings),
                  label: const Text('Conceder Permiso'),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppColors.primary,
                    foregroundColor: AppColors.textOnPrimary,
                  ),
                ),
              ],
              
              const Spacer(flex: 2),
              
              // Último resultado
              if (_lastScannedData != null) ...[
                const Divider(),
                const SizedBox(height: AppSpacing.medium),
                const Text(
                  'Último escaneo:',
                  style: TextStyle(
                    fontWeight: FontWeight.w600,
                    color: AppColors.textSecondary,
                  ),
                ),
                const SizedBox(height: AppSpacing.small),
                Container(
                  padding: const EdgeInsets.all(AppSpacing.medium),
                  decoration: BoxDecoration(
                    color: AppColors.surface,
                    borderRadius: BorderRadius.circular(AppSpacing.radiusMedium),
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Datos: ${_lastScannedData!.length > 50 ? _lastScannedData!.substring(0, 50) + '...' : _lastScannedData}',
                        style: const TextStyle(
                          fontSize: 12,
                          color: AppColors.textSecondary,
                          fontFamily: 'monospace',
                        ),
                      ),
                      if (_lastConfig != null) ...[
                        const SizedBox(height: AppSpacing.small),
                        Text(
                          'Tipo: ${_lastConfig!.type.name}',
                          style: const TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                            color: AppColors.primary,
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
