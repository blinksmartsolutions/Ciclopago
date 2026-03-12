import 'package:flutter/material.dart';

/// Constantes de espaciado para mantener consistencia visual
/// Define los valores de margen, padding y radios utilizados en toda la app
class AppSpacing {
  // Espaciado base (4px)
  static const double base = 4.0;

  // Valores de espaciado
  static const double xxSmall = base * 1; // 4px
  static const double xSmall = base * 2;  // 8px
  static const double small = base * 3;   // 12px
  static const double medium = base * 4;  // 16px
  static const double large = base * 6;   // 24px
  static const double xLarge = base * 8;  // 32px
  static const double xxLarge = base * 10; // 40px
  static const double xxxLarge = base * 12; // 48px

  // Radios de bordes
  static const double radiusNone = 0;
  static const double radiusXSmall = base * 1;  // 4px
  static const double radiusSmall = base * 2;   // 8px
  static const double radiusMedium = base * 3;   // 12px
  static const double radiusLarge = base * 4;    // 16px
  static const double radiusXLarge = base * 6;   // 24px
  static const double radiusXXLarge = base * 8;  // 32px

  // Alturas de componentes
  static const double buttonHeight = base * 12;    // 48px
  static const double buttonHeightSmall = base * 8; // 32px
  static const double inputHeight = base * 12;    // 48px
  static const double cardMinHeight = base * 20;   // 80px
  static const double listItemHeight = base * 14;  // 56px
  static const double appBarHeight = base * 14;    // 56px
  static const double bottomNavHeight = base * 14; // 56px

  // Anchos máximos para responsive design
  static const double maxWidthMobile = 480.0;
  static const double maxWidthTablet = 768.0;
  static const double maxWidthDesktop = 1024.0;

  // Padding para contenedores
  static const EdgeInsets paddingXS = EdgeInsets.all(xSmall);
  static const EdgeInsets paddingS = EdgeInsets.all(small);
  static const EdgeInsets paddingM = EdgeInsets.all(medium);
  static const EdgeInsets paddingL = EdgeInsets.all(large);
  static const EdgeInsets paddingXL = EdgeInsets.all(xLarge);

  // Padding horizontal
  static const EdgeInsets paddingHorizontalS = EdgeInsets.symmetric(horizontal: small);
  static const EdgeInsets paddingHorizontalM = EdgeInsets.symmetric(horizontal: medium);
  static const EdgeInsets paddingHorizontalL = EdgeInsets.symmetric(horizontal: large);
  static const EdgeInsets paddingHorizontalXL = EdgeInsets.symmetric(horizontal: xLarge);

  // Padding vertical
  static const EdgeInsets paddingVerticalS = EdgeInsets.symmetric(vertical: small);
  static const EdgeInsets paddingVerticalM = EdgeInsets.symmetric(vertical: medium);
  static const EdgeInsets paddingVerticalL = EdgeInsets.symmetric(vertical: large);
  static const EdgeInsets paddingVerticalXL = EdgeInsets.symmetric(vertical: xLarge);

  // Padding simétrico
  static const EdgeInsets paddingSymmetricSM = EdgeInsets.symmetric(
    horizontal: small,
    vertical: medium,
  );
  static const EdgeInsets paddingSymmetricML = EdgeInsets.symmetric(
    horizontal: medium,
    vertical: large,
  );
  static const EdgeInsets paddingSymmetricLX = EdgeInsets.symmetric(
    horizontal: large,
    vertical: xLarge,
  );

  // Margin para contenedores
  static const EdgeInsets marginXS = EdgeInsets.all(xSmall);
  static const EdgeInsets marginS = EdgeInsets.all(small);
  static const EdgeInsets marginM = EdgeInsets.all(medium);
  static const EdgeInsets marginL = EdgeInsets.all(large);
  static const EdgeInsets marginXL = EdgeInsets.all(xLarge);

  // Margin horizontal
  static const EdgeInsets marginHorizontalS = EdgeInsets.symmetric(horizontal: small);
  static const EdgeInsets marginHorizontalM = EdgeInsets.symmetric(horizontal: medium);
  static const EdgeInsets marginHorizontalL = EdgeInsets.symmetric(horizontal: large);
  static const EdgeInsets marginHorizontalXL = EdgeInsets.symmetric(horizontal: xLarge);

  // Margin vertical
  static const EdgeInsets marginVerticalS = EdgeInsets.symmetric(vertical: small);
  static const EdgeInsets marginVerticalM = EdgeInsets.symmetric(vertical: medium);
  static const EdgeInsets marginVerticalL = EdgeInsets.symmetric(vertical: large);
  static const EdgeInsets marginVerticalXL = EdgeInsets.symmetric(vertical: xLarge);

  // Espaciado entre elementos
  static const SizedBox gapXXS = SizedBox(height: xxSmall);
  static const SizedBox gapXS = SizedBox(height: xSmall);
  static const SizedBox gapS = SizedBox(height: small);
  static const SizedBox gapM = SizedBox(height: medium);
  static const SizedBox gapL = SizedBox(height: large);
  static const SizedBox gapXL = SizedBox(height: xLarge);
  static const SizedBox gapXXL = SizedBox(height: xxLarge);

  // Espaciado horizontal entre elementos
  static const SizedBox gapHorizontalXXS = SizedBox(width: xxSmall);
  static const SizedBox gapHorizontalXS = SizedBox(width: xSmall);
  static const SizedBox gapHorizontalS = SizedBox(width: small);
  static const SizedBox gapHorizontalM = SizedBox(width: medium);
  static const SizedBox gapHorizontalL = SizedBox(width: large);
  static const SizedBox gapHorizontalXL = SizedBox(width: xLarge);
  static const SizedBox gapHorizontalXXL = SizedBox(width: xxLarge);

  // Separadores
  static const Divider divider = Divider(
    height: 1,
    thickness: 1,
    color: Color(0xFFE9ECEF),
  );

  static const VerticalDivider verticalDivider = VerticalDivider(
    width: 1,
    thickness: 1,
    color: Color(0xFFE9ECEF),
  );
}
