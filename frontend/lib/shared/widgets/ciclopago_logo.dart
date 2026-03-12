import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';

import '../../theme/app_colors.dart';

/// Logo widget de CICLOPAGO
/// Componente reutilizable para mostrar el logo en diferentes tamaños
class CicloPagoLogo extends StatelessWidget {
  final double size;
  final Color? color;
  final bool showText;

  const CicloPagoLogo({
    super.key,
    this.size = 48.0,
    this.color,
    this.showText = false,
  });

  @override
  Widget build(BuildContext context) {
    final logoColor = color ?? AppColors.primary;

    if (showText) {
      // Logo con texto
      return Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          _buildLogoIcon(logoColor),
          const SizedBox(width: 12),
          _buildLogoText(logoColor),
        ],
      );
    } else {
      // Solo logo icono
      return _buildLogoIcon(logoColor);
    }
  }

  /// Construir el ícono del logo
  Widget _buildLogoIcon(Color color) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        color: color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(size * 0.2),
      ),
      child: Center(
        child: Icon(
          _getLogoIcon(),
          size: size * 0.6,
          color: color,
        ),
      ),
    );
  }

  /// Construir el texto del logo
  Widget _buildLogoText(Color color) {
    return Text(
      'CICLOPAGO',
      style: TextStyle(
        fontSize: size * 0.4,
        fontWeight: FontWeight.bold,
        color: color,
        letterSpacing: 1.2,
      ),
    );
  }

  /// Obtener ícono del logo basado en el tema
  IconData _getLogoIcon() {
    // Por ahora usamos un ícono genérico
    // En producción, esto sería un SVG personalizado
    return Icons.sync_alt_rounded;
  }
}

/// Logo SVG personalizado (placeholder para implementación futura)
class CicloPagoLogoSvg extends StatelessWidget {
  final double size;
  final Color? color;

  const CicloPagoLogoSvg({
    super.key,
    this.size = 48.0,
    this.color,
  });

  @override
  Widget build(BuildContext context) {
    final logoColor = color ?? AppColors.primary;

    return SvgPicture.asset(
      'assets/icons/ciclopago_logo.svg',
      width: size,
      height: size,
      colorFilter: ColorFilter.mode(
        logoColor,
        BlendMode.srcIn,
      ),
      placeholderBuilder: (context) => Container(
        width: size,
        height: size,
        decoration: BoxDecoration(
          color: logoColor.withOpacity(0.1),
          borderRadius: BorderRadius.circular(size * 0.2),
        ),
        child: Icon(
          Icons.sync_alt_rounded,
          size: size * 0.6,
          color: logoColor,
        ),
      ),
    );
  }
}
