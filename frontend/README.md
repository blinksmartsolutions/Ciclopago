# CICLOPAGO Frontend

App móvil Flutter para gestión de pagos recurrentes con experiencia fintech moderna.

## Tecnologías

- **Framework**: Flutter
- **Lenguaje**: Dart
- **State Management**: Riverpod
- **Routing**: GoRouter
- **HTTP**: Dio
- **Local Storage**: Hive
- **Security**: flutter_secure_storage
- **Biometrics**: local_auth
- **Notifications**: firebase_messaging

## Arquitectura

### Estructura de Carpetas

```
lib/
├── core/                  # Configuración global
│   ├── constants/         # Constantes de la app
│   ├── errors/            # Manejo de errores
│   ├── network/           # Configuración HTTP
│   └── security/          # Seguridad y tokens
├── shared/                # Componentes reutilizables
│   ├── widgets/           # Widgets comunes
│   ├── extensions/        # Extensiones de Dart
│   └── utils/             # Utilidades
├── theme/                 # Sistema de diseño
│   ├── app_theme.dart     # Tema principal
│   ├── colors.dart        # Paleta de colores
│   ├── typography.dart    # Tipografías
│   └── spacing.dart       # Espaciado
├── routing/               # Navegación
│   ├── app_router.dart    # Configuración de rutas
│   └── route_names.dart   # Nombres de rutas
├── features/              # Pantallas por feature
│   ├── auth/              # Autenticación
│   │   ├── data/          # Repositories y models
│   │   ├── domain/        # Lógica de negocio
│   │   └── presentation/  # UI y providers
│   ├── dashboard/         # Dashboard principal
│   ├── bank_accounts/     # Cuentas bancarias
│   ├── beneficiaries/     # Beneficiarios
│   ├── recurring_payments/# Pagos recurrentes
│   ├── approvals/         # Centro de aprobaciones
│   ├── transactions/      # Historial de transacciones
│   ├── notifications/     # Centro de notificaciones
│   └── profile/           # Perfil y configuración
└── main.dart              # Punto de entrada
```

## Sistema de Diseño

### Colores Principales
- **Primario**: Naranja (#FF6B35)
- **Secundario**: Azul Claro (#4A90E2)
- **Fondo**: Blanco (#FFFFFF)
- **Texto**: Gris Oscuro (#2C3E50)

### Componentes Base
- **CustomButton**: Botones con estados y variantes
- **CustomCard**: Tarjetas con sombras suaves
- **StatusBadge**: Badges para estados transaccionales
- **EmptyState**: Estados vacíos ilustrados
- **LoadingIndicator**: Indicadores de carga

## Pantallas Principales

1. **Splash**: Pantalla de carga inicial
2. **Auth**: Login y registro
3. **Dashboard**: Resumen financiero
4. **Bank Accounts**: Gestión de cuentas vinculadas
5. **Beneficiaries**: CRUD de beneficiarios
6. **Recurring Payments**: Gestión de pagos programados
7. **Approvals**: Centro de aprobaciones
8. **Transactions**: Historial completo
9. **Profile**: Configuración y seguridad

## Gestión de Estado

Usamos **Riverpod** por:
- Tipado fuerte y seguridad
- Composición simple
- Testing fácil
- Integración nativa con Flutter

### Providers Principales
- `authProvider`: Estado de autenticación
- `dashboardProvider`: Datos del dashboard
- `bankAccountsProvider`: Cuentas bancarias
- `recurringPaymentsProvider`: Pagos recurrentes

## Instalación

1. Instalar dependencias:
   ```bash
   flutter pub get
   ```

2. Configurar variables de entorno:
   ```bash
   cp .env.example .env
   ```

3. Ejecutar app:
   ```bash
   flutter run
   ```

## Variables de Entorno

```env
# API Base URL
API_BASE_URL=http://localhost:3000

# Firebase
FIREBASE_MESSAGING_SENDER_ID=your-sender-id
FIREBASE_PROJECT_ID=your-project-id
```

## Buenas Prácticas

- **Clean Architecture**: Separación clara de capas
- **Type Safety**: Tipado fuerte en todo el código
- **Error Handling**: Manejo centralizado de errores
- **Testing**: Tests unitarios y de integración
- **Performance**: Optimización de renders y memoria
