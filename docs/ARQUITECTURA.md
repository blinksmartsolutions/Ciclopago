# Arquitectura CICLOPAGO

## Visión General

CICLOPAGO es una aplicación fintech de pagos recurrentes construida con una arquitectura cliente-servidor moderna y escalable.

## Stack Tecnológico

### Backend
- **Framework**: NestJS (TypeScript)
- **Base de Datos**: PostgreSQL
- **ORM**: Prisma
- **Cache**: Redis
- **Autenticación**: JWT + Refresh Tokens
- **Documentación**: Swagger/OpenAPI
- **Notificaciones**: Firebase Cloud Messaging

### Frontend
- **Framework**: Flutter
- **Lenguaje**: Dart
- **Estado**: Riverpod
- **Routing**: GoRouter
- **HTTP**: Dio
- **Storage**: Hive + Flutter Secure Storage

### Infraestructura
- **Contenedores**: Docker
- **Orquestación**: Docker Compose
- **Reverse Proxy**: Nginx
- **Monitoreo**: Health Checks

## Arquitectura de Base de Datos

### Diseño Relacional
El schema está diseñado con relaciones bien definidas para mantener integridad referencial:

```
Users (1) → (N) BankAccounts
Users (1) → (N) Beneficiaries  
Users (1) → (N) RecurringPayments
Users (1) → (N) Notifications

Banks (1) → (N) BankAccounts
Banks (1) → (N) CommissionSchemes

RecurringPayments (1) → (N) PaymentEvents
PaymentEvents (1) → (N) Transactions
Transactions (1) → (N) TransactionAttempts

Banks (1) → (N) WeeklySettlements
WeeklySettlements (1) → (N) WeeklySettlementDetails
```

### Enums y Estados
- **UserStatus**: ACTIVE, INACTIVE, SUSPENDED, DELETED
- **PaymentEventStatus**: SCHEDULED, PENDING_APPROVAL, APPROVED, COMPLETED, FAILED
- **TransactionStatus**: PENDING, PROCESSING, COMPLETED, FAILED
- **ApprovalMode**: AUTOMATIC, OPTIMIZED

## Arquitectura de Módulos (Backend)

### Estructura por Dominio
```
src/modules/
├── auth/              # Autenticación y tokens
├── users/             # Gestión de usuarios
├── banks/             # Catálogo de bancos
├── bank-accounts/     # Cuentas bancarias
├── beneficiaries/     # Beneficiarios
├── recurring-payments/# Pagos recurrentes
├── payment-events/    # Eventos de pago
├── approvals/         # Centro de aprobaciones
├── transactions/      # Transacciones
├── commissions/       # Comisiones
├── settlements/       # Liquidaciones
├── notifications/     # Notificaciones
├── dashboard/         # Dashboard
└── audit/            # Auditoría
```

### Patrón de Módulo
Cada módulo sigue la estructura:
```
module/
├── controller.ts      # Endpoints REST
├── service.ts         # Lógica de negocio
├── dto/              # Data Transfer Objects
├── entities/         # Mappers (si aplica)
├── repository/       # Abstracción de datos
└── tests/           # Tests unitarios
```

## Arquitectura Frontend

### Estructura por Features
```
lib/features/
├── auth/              # Autenticación
├── dashboard/         # Dashboard principal
├── bank_accounts/     # Cuentas bancarias
├── beneficiaries/     # Beneficiarios
├── recurring_payments/# Pagos recurrentes
├── approvals/         # Centro de aprobaciones
├── transactions/      # Historial
├── notifications/     # Notificaciones
└── profile/           # Perfil y configuración
```

### Gestión de Estado
Usamos **Riverpod** por:
- Tipado fuerte y seguridad
- Composición simple
- Testing fácil
- Integración nativa con Flutter

### Arquitectura Limpia
```
feature/
├── data/              # Repositories y models
│   ├── models/       # DTOs
│   ├── repositories/ # Implementaciones
│   └── services/    # API clients
├── domain/           # Lógica de negocio
│   ├── entities/     # Entidades del dominio
│   ├── repositories/ # Interfaces
│   └── usecases/    # Casos de uso
└── presentation/     # UI
    ├── pages/        # Pantallas completas
    ├── widgets/      # Componentes reutilizables
    └── providers/    # Riverpod providers
```

## Flujo de Autenticación

### 1. Registro
```
Client → POST /auth/register → Server
Server → Validar email único
Server → Hash password (bcrypt)
Server → Crear usuario + security settings
Server → Generar JWT + Refresh Token
Server → Retornar tokens + usuario
```

### 2. Login
```
Client → POST /auth/login → Server
Server → Validar credenciales
Server → Generar tokens
Server → Guardar refresh token en BD
Server → Retornar tokens + usuario
```

### 3. Refresh Token
```
Client → POST /auth/refresh → Server
Server → Validar refresh token en BD
Server → Generar nuevos tokens
Server → Actualizar refresh token
Server → Retornar nuevos tokens
```

## Flujo de Pagos Recurrentes

### 1. Creación
```
User → Configurar pago recurrente → Frontend
Frontend → POST /recurring-payments → Backend
Backend → Validar datos
Backend → Crear recurring payment
Backend → Programar primer evento
Backend → Retornar confirmación
```

### 2. Ejecución Automática
```
Scheduler → Detectar pagos pendientes → Backend
Backend → Crear payment event
Backend → Si AUTOMATIC → Ejecutar directamente
Backend → Si OPTIMIZED → Enviar notificación
Backend → Procesar transacción bancaria
Backend → Actualizar estado
Backend → Calcular comisiones
Backend → Enviar notificación resultado
```

### 3. Aprobación Optimizada
```
Backend → Enviar push notification → User
User → Recibir notificación → Frontend
User → Aprobar/Rechazar → Frontend
Frontend → POST /approvals/:id/approve → Backend
Backend → Actualizar estado approval
Backend → Ejecutar o cancelar pago
```

## Sistema de Comisiones

### Cálculo de Comisiones
```
Transaction Amount = 100 VES
Bank Fee = 100 * 0.5% + 0.5 VES = 0.5 + 0.5 = 1.0 VES
CicloPago Fee = 100 * 0.1% + 0.2 VES = 0.1 + 0.2 = 0.3 VES
Net Amount = 100 - 1.0 - 0.3 = 98.7 VES
```

### Liquidación Semanal
```
Scheduler → Domingo 23:59 → Backend
Backend → Agrupar transacciones por banco
Backend → Calcular totales por banco
Backend → Crear weekly settlement
Backend → Generar reporte
Backend → Enviar a banco (si aplica)
```

## Seguridad

### Backend
- **JWT**: Access tokens (15min) + Refresh tokens (7d)
- **Password Hashing**: bcrypt con 12 rounds
- **Rate Limiting**: 100 requests por minuto por IP
- **Input Validation**: class-validator con sanitización
- **CORS**: Configuración restrictiva
- **HTTPS**: Enforzado en producción

### Frontend
- **Secure Storage**: Tokens en Flutter Secure Storage
- **Biometric Auth**: Integración con local_auth
- **Certificate Pinning**: Para comunicación con API
- **Root Detection**: Protección contra dispositivos rooteados
- **App Obfuscation**: Código ofuscado en producción

## Monitoreo y Logging

### Health Checks
- **Database**: Conexión y latencia
- **Redis**: Conectividad y memoria
- **External APIs**: Disponibilidad y response time
- **Queue Systems**: Tamaño y procesamiento

### Logging
- **Structured Logs**: JSON format
- **Log Levels**: ERROR, WARN, INFO, DEBUG
- **Correlation IDs**: Para trace de requests
- **Sensitive Data**: Sanitizado automáticamente

### Métricas
- **Response Times**: Por endpoint
- **Error Rates**: Por tipo de error
- **Active Users**: DAU/MAU
- **Transaction Volumes**: Por período

## Escalabilidad

### Horizontal Scaling
- **Stateless Services**: Todos los servicios son stateless
- **Load Balancer**: Nginx como reverse proxy
- **Database**: Read replicas para consultas
- **Cache**: Redis cluster para alta disponibilidad

### Microservices Roadmap
Fase 1: Monolito modular (actual)
Fase 2: Extraer servicios críticos (auth, payments)
Fase 3: Migrar a microservices completos

### Performance Optimizations
- **Database Indexing**: Índices estratégicos en queries frecuentes
- **Caching Strategy**: Múltiples niveles (Redis, in-memory)
- **Connection Pooling**: Optimización de conexiones a BD
- **Lazy Loading**: Carga bajo demanda de datos relacionados

## Disaster Recovery

### Backups
- **Database**: Backups diarios automáticos
- **Retention**: 30 días diarios, 12 semanas semanales, 12 meses mensuales
- **Point-in-Time Recovery**: Capacidad de restaurar a cualquier momento

### High Availability
- **Multi-AZ**: Despliegue en múltiples zonas de disponibilidad
- **Failover Automático**: Detección y recuperación automática
- **Data Replication**: Replicación síncrona y asíncrona

## Desarrollo y Deploy

### Environment Strategy
- **Development**: Docker Compose local
- **Staging**: Ambiente idéntico a producción
- **Production**: Kubernetes cluster

### CI/CD Pipeline
```
Git Push → Run Tests → Build Images → Security Scan → Deploy Staging → E2E Tests → Deploy Production
```

### Feature Flags
- **LaunchDarkly**: Gestión de features flags
- **Gradual Rollout**: Liberación progresiva
- **Kill Switch**: Apagado rápido de features problemáticos
