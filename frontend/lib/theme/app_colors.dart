/// Paleta de colores principal de CICLOPAGO
/// Define la identidad visual de la marca fintech
class AppColors {
  // Colores principales - Identidad de marca
  static const Color primary = Color(0xFFFF6B35); // Naranja vibrante
  static const Color primaryLight = Color(0xFFFF8A65); // Naranja más claro
  static const Color primaryDark = Color(0xFFE64A19); // Naranja más oscuro

  // Colores secundarios
  static const Color secondary = Color(0xFF4A90E2); // Azul claro
  static const Color secondaryLight = Color(0xFF6BA3E5); // Azul más claro
  static const Color secondaryDark = Color(0xFF357ABD); // Azul más oscuro

  // Colores neutros
  static const Color background = Color(0xFFFFFFFF); // Blanco puro
  static const Color surface = Color(0xFFF8F9FA); // Gris muy claro
  static const Color surfaceVariant = Color(0xFFF1F3F4); // Gris claro
  static const Color onSurface = Color(0xFF2C3E50); // Gris oscuro
  static const Color onSurfaceVariant = Color(0xFF6C757D); // Gris medio

  // Colores de texto
  static const Color textPrimary = Color(0xFF2C3E50); // Texto principal
  static const Color textSecondary = Color(0xFF6C757D); // Texto secundario
  static const Color textTertiary = Color(0xFFADB5BD); // Texto terciario
  static const Color textOnPrimary = Color(0xFFFFFFFF); // Texto sobre primario
  static const Color textOnSecondary = Color(0xFFFFFFFF); // Texto sobre secundario

  // Colores de estados
  static const Color success = Color(0xFF28A745); // Verde éxito
  static const Color successLight = Color(0xFFD4EDDA); // Verde claro fondo
  static const Color warning = Color(0xFFFFC107); // Amarillo advertencia
  static const Color warningLight = Color(0xFFFFF3CD); // Amarillo claro fondo
  static const Color error = Color(0xFFDC3545); // Rojo error
  static const Color errorLight = Color(0xFFF8D7DA); // Rojo claro fondo
  static const Color info = Color(0xFF17A2B8); // Azul información
  static const Color infoLight = Color(0xFFD1ECF1); // Azul claro fondo

  // Colores de bordes y divisores
  static const Color border = Color(0xFFDEE2E6); // Borde estándar
  static const Color borderLight = Color(0xFFF1F3F4); // Borde claro
  static const Color divider = Color(0xFFE9ECEF); // Divisor

  // Colores de sombras
  static const Color shadow = Color(0x1A000000); // Sombra estándar
  static const Color shadowLight = Color(0x0D000000); // Sombra ligera
  static const Color shadowDark = Color(0x33000000); // Sombra oscura

  // Colores específicos para fintech
  static const Color income = Color(0xFF28A745); // Ingresos verde
  static const Color expense = Color(0xFFDC3545); // Egresos rojo
  static const Color pending = Color(0xFFFFC107); // Pendiente amarillo
  static const Color processing = Color(0xFF17A2B8); // Procesando azul
  static const Color completed = Color(0xFF28A745); // Completado verde
  static const Color failed = Color(0xFFDC3545); // Fallido rojo

  // Colores para badges y estados de transacciones
  static const Color statusActive = Color(0xFF28A745); // Activo verde
  static const Color statusInactive = Color(0xFF6C757D); // Inactivo gris
  static const Color statusPending = Color(0xFFFFC107); // Pendiente amarillo
  static const Color statusConnected = Color(0xFF28A745); // Conectado verde
  static const Color statusDisconnected = Color(0xFFDC3545); // Desconectado rojo

  // Gradientes
  static const List<Color> primaryGradient = [
    primary,
    primaryLight,
  ];

  static const List<Color> secondaryGradient = [
    secondary,
    secondaryLight,
  ];

  static const List<Color> backgroundGradient = [
    background,
    surface,
  ];

  // Colores para modo oscuro (futuro)
  static const Color darkBackground = Color(0xFF121212);
  static const Color darkSurface = Color(0xFF1E1E1E);
  static const Color darkOnSurface = Color(0xFFFFFFFF);
  static const Color darkBorder = Color(0xFF333333);
}

import 'package:flutter/material.dart';
