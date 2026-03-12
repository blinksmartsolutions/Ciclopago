# CICLOPAGO Backend

API RESTful construida con NestJS para la gestión de pagos recurrentes.

## Tecnologías

- **Framework**: NestJS
- **Lenguaje**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Cache**: Redis
- **Auth**: JWT + Refresh Tokens
- **Documentation**: Swagger/OpenAPI
- **Validation**: class-validator
- **Testing**: Jest

## Estructura de Módulos

```
src/
├── modules/
│   ├── auth/              # Autenticación y tokens
│   ├── users/             # Gestión de usuarios
│   ├── banks/             # Catálogo de bancos
│   ├── bank-accounts/     # Cuentas bancarias vinculadas
│   ├── beneficiaries/     # Beneficiarios de pagos
│   ├── recurring-payments/# Pagos recurrentes
│   ├── payment-events/    # Eventos de pago programados
│   ├── approvals/         # Centro de aprobaciones
│   ├── transactions/      # Transacciones ejecutadas
│   ├── commissions/       # Comisiones y fees
│   ├── settlements/       # Liquidaciones semanales
│   ├── notifications/     # Notificaciones push
│   ├── dashboard/         # Dashboard y resúmenes
│   ├── audit/             # Auditoría de acciones
│   └── health/            # Health checks
├── common/                # Utilidades compartidas
├── config/                # Configuración centralizada
└── prisma/                # Schema y migraciones
```

## Endpoints Principales

### Autenticación
- `POST /auth/register` - Registro de usuarios
- `POST /auth/login` - Inicio de sesión
- `POST /auth/refresh` - Refrescar token
- `GET /auth/me` - Perfil del usuario actual

### Cuentas Bancarias
- `GET /bank-accounts` - Listar cuentas vinculadas
- `POST /bank-accounts` - Vincular nueva cuenta
- `GET /bank-accounts/:id/balances` - Consultar saldos

### Pagos Recurrentes
- `GET /recurring-payments` - Listar pagos recurrentes
- `POST /recurring-payments` - Crear pago recurrente
- `POST /recurring-payments/:id/pause` - Pausar pago

### Aprobaciones
- `GET /payment-events/pending-approvals` - Pagos pendientes
- `POST /approvals/:paymentEventId/approve` - Aprobar pago

## Instalación

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Configurar variables de entorno:
   ```bash
   cp .env.example .env
   ```

3. Levantar servicios:
   ```bash
   docker-compose up -d postgres redis
   ```

4. Migraciones y seeds:
   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

5. Iniciar desarrollo:
   ```bash
   npm run start:dev
   ```

## Documentación API

Acceder a Swagger en: `http://localhost:3000/api`

## Variables de Entorno

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ciclopago"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-secret-key"
JWT_REFRESH_SECRET="your-refresh-secret-key"

# Firebase
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_PRIVATE_KEY="your-private-key"
```
