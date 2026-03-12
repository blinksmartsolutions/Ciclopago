import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import 'routing/app_router.dart';
import 'theme/app_theme.dart';
import 'theme/app_colors.dart';
import 'features/splash/presentation/pages/splash_page.dart';

/// Widget principal de la aplicación CICLOPAGO
/// Configura tema, routing y estructura global
class CicloPagoApp extends ConsumerWidget {
  const CicloPagoApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // Obtener configuración del router
    final router = ref.watch(appRouterProvider);

    return MaterialApp.router(
      // Configuración del router
      routerConfig: router,

      // Configuración del tema
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: ThemeMode.light, // Por ahora solo tema claro

      // Configuración de debug
      debugShowCheckedModeBanner: false,

      // Configuración de títulos
      title: 'CICLOPAGO',

      // Configuración de comportamiento de scroll
      builder: (context, child) {
        return ScrollConfiguration(
          behavior: const ScrollBehaviorModified(),
          child: child!,
        );
      },
    );
  }
}

/// Comportamiento personalizado para scroll
/// Elimina el glow effect de Android y mejora la experiencia
class ScrollBehaviorModified extends ScrollBehavior {
  const ScrollBehaviorModified();

  @override
  Widget buildOverscrollIndicator(
    BuildContext context,
    Widget child,
    ScrollableDetails details,
  ) {
    return child;
  }

  @override
  Widget buildViewportChrome(
    BuildContext context,
    Widget child,
    AxisDirection axisDirection,
  ) {
    return child;
  }
}
