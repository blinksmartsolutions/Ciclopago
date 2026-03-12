# Guía de Instalación CICLOPAGO

## Requisitos Previos

### Software Necesario
- **Node.js** 18+ 
- **Docker** y **Docker Compose**
- **Git**
- **Flutter** 3.1+ (para desarrollo móvil)
- **PostgreSQL Client** (opcional, para administración)

### Hardware Recomendado
- **RAM**: 8GB mínimo, 16GB recomendado
- **Almacenamiento**: 20GB libres
- **Procesador**: 4 cores mínimo

## Instalación Rápida (Docker)

### 1. Clonar Repositorio
```bash
git clone https://github.com/ciclopago/ciclopago.git
cd ciclopago
```

### 2. Configurar Variables de Entorno
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend  
cp frontend/.env.example frontend/.env
```

### 3. Levantar Servicios
```bash
docker-compose up -d
```

### 4. Esperar a que los Servicios Estén Listos
```bash
# Verificar estado de los servicios
docker-compose ps

# Ver logs del backend
docker-compose logs -f backend

# Ver logs del frontend
docker-compose logs -f frontend
```

### 5. Acceder a la Aplicación
- **Backend API**: http://localhost:3000
- **Documentación Swagger**: http://localhost:3000/api/docs
- **Frontend Web**: http://localhost:8080

## Instalación Manual (Desarrollo)

### Backend (NestJS)

#### 1. Instalar Dependencias
```bash
cd backend
npm install
```

#### 2. Configurar Variables de Entorno
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

#### 3. Levantar Base de Datos
```bash
# Usando Docker (recomendado)
docker run -d \
  --name ciclopago-postgres \
  -e POSTGRES_DB=ciclopago \
  -e POSTGRES_USER=ciclopago_user \
  -e POSTGRES_PASSWORD=ciclopago_password \
  -p 5432:5432 \
  postgres:15-alpine

# O usando PostgreSQL local
# Crear base de datos 'ciclopago' manualmente
```

#### 4. Ejecutar Migraciones
```bash
npx prisma migrate dev
npx prisma generate
```

#### 5. Poblar Base de Datos (Seed)
```bash
npx prisma db seed
```

#### 6. Iniciar Servidor de Desarrollo
```bash
npm run start:dev
```

### Frontend (Flutter)

#### 1. Instalar Flutter SDK
```bash
# Descargar Flutter desde https://flutter.dev/docs/get-started/install
# Agregar flutter a tu PATH

# Verificar instalación
flutter doctor
```

#### 2. Instalar Dependencias
```bash
cd frontend
flutter pub get
```

#### 3. Configurar Firebase
```bash
# Crear proyecto en Firebase Console
# Descargar archivo google-services.json (Android)
# Descargar archivo GoogleService-Info.plist (iOS)
# Colocar archivos en las carpetas correspondientes
```

#### 4. Configurar Variables de Entorno
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

#### 5. Ejecutar Aplicación
```bash
# Para desarrollo web
flutter run -d chrome

# Para Android (con dispositivo conectado)
flutter run -d android

# Para iOS (con dispositivo conectado)
flutter run -d ios
```

## Configuración Detallada

### Backend - Variables de Entorno Clave

#### Base de Datos
```env
DATABASE_URL="postgresql://user:password@localhost:5432/ciclopago"
```

#### JWT
```env
JWT_SECRET="your-super-secret-jwt-key-min-32-characters"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-min-32-characters"
JWT_EXPIRATION="15m"
JWT_REFRESH_EXPIRATION="7d"
```

#### Firebase
```env
FIREBASE_PROJECT_ID="your-firebase-project-id"
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com"
```

### Frontend - Variables de Entorno Clave

#### API
```env
API_BASE_URL="http://localhost:3000"
```

#### Firebase
```env
FIREBASE_PROJECT_ID="your-firebase-project-id"
FIREBASE_MESSAGING_SENDER_ID="123456789012"
FIREBASE_API_KEY="your-firebase-api-key"
```

## Verificación de Instalación

### Backend Health Check
```bash
curl http://localhost:3000/api/health
```

**Respuesta esperada:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "uptime": 3600,
  "database": "connected",
  "redis": "connected"
}
```

### Frontend - Verificar Conexión
1. Abrir la app en navegador/dispositivo
2. Verificar que cargue la pantalla de splash
3. Navegar a la pantalla de login
4. Intentar registrar un usuario

### Prueba de Integración
```bash
# Registrar usuario de prueba
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@ciclopago.com",
    "password": "Password123!",
    "firstName": "Test",
    "lastName": "User"
  }'

# Iniciar sesión
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@ciclopago.com",
    "password": "Password123!"
  }'
```

## Desarrollo Productivo

### VS Code - Extensiones Recomendadas
```json
{
  "recommendations": [
    "ms-vscode.vscode-typescript-next",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "ms-vscode-remote.remote-containers",
    "dart-code.flutter",
    "dart-code.dart-code"
  ]
}
```

### Configuración de Git Hooks
```bash
# Instalar husky para pre-commit hooks
npm install --save-dev husky

# Configurar pre-commit
npx husky add .husky/pre-commit "npm run lint && npm run test"

# Configurar pre-push
npx husky add .husky/pre-push "npm run test:e2e"
```

### Scripts de Desarrollo Útiles

#### Backend (package.json)
```json
{
  "scripts": {
    "dev": "npm run start:dev",
    "build": "npm run build",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:e2e": "jest --config ./test/jest-e2e.json",
    "lint": "eslint src/**/*.ts",
    "lint:fix": "eslint src/**/*.ts --fix",
    "format": "prettier --write src/**/*.ts",
    "db:reset": "npx prisma migrate reset --force",
    "db:seed": "npx prisma db seed",
    "db:studio": "npx prisma studio"
  }
}
```

#### Frontend (scripts personalizados)
```bash
# En frontend/scripts/dev.sh
#!/bin/bash
flutter pub get
flutter pub run build_runner build
flutter run -d chrome
```

## Troubleshooting

### Problemas Comunes

#### Puerto 3000 en uso
```bash
# Matar proceso en puerto 3000
lsof -ti:3000 | xargs kill -9

# O cambiar puerto en .env
PORT=3001
```

#### Problemas con PostgreSQL
```bash
# Reiniciar contenedor PostgreSQL
docker-compose restart postgres

# Ver logs de PostgreSQL
docker-compose logs postgres

# Conectar a PostgreSQL
docker exec -it ciclopago-postgres psql -U ciclopago_user -d ciclopago
```

#### Problemas con Flutter
```bash
# Limpiar cache de Flutter
flutter clean
flutter pub get

# Verificar dependencias
flutter doctor -v

# Reinstalar Flutter
rm -rf /path/to/flutter
# Descargar e instalar nuevamente
```

#### Problemas con Firebase
```bash
# Verificar configuración de Firebase
flutter pub run flutterfire_cli:configure

# Reinstalar plugins de Firebase
flutter pub remove firebase_core
flutter pub add firebase_core
```

### Logs y Debugging

#### Backend Logs
```bash
# Logs en tiempo real
docker-compose logs -f backend

# Logs específicos
docker-compose logs backend | grep ERROR

# Logs de Prisma
npx prisma studio
```

#### Frontend Logs
```bash
# Habilitar logging detallado
flutter run --debug

# Logs de performance
flutter run --profile

# Logs de construcción
flutter build apk --debug --verbose
```

### Performance Issues

#### Backend
```bash
# Monitorear uso de memoria
docker stats

# Perfilado de consultas Prisma
npx prisma db execute --file queries.sql

# Análisis de rendimiento
npm run build
node --prof dist/main.js
```

#### Frontend
```bash
# Flutter Inspector
flutter run --debug

# Performance Overlay
flutter run --profile --debug

# Análisis de tamaño de APK
flutter build apk --analyze-size
```

## Producción

### Build para Producción

#### Backend
```bash
npm run build
npm run start:prod
```

#### Frontend
```bash
# APK para Android
flutter build apk --release

# IPA para iOS
flutter build ios --release

# Web
flutter build web --release
```

### Despliegue

#### Docker (Recomendado)
```bash
# Build de imágenes
docker-compose -f docker-compose.prod.yml build

# Despliegue
docker-compose -f docker-compose.prod.yml up -d
```

#### Kubernetes
```bash
# Aplicar configuración
kubectl apply -f k8s/

# Verificar despliegue
kubectl get pods -n ciclopago
```

## Soporte

### Documentación Adicional
- [Arquitectura del Sistema](./ARQUITECTURA.md)
- [Flujo de Negocio](./FLUJO_NEGOCIO.md)
- [API Documentation](http://localhost:3000/api/docs)

### Comunidad
- **Issues**: GitHub Repository
- **Discussions**: GitHub Discussions
- **Email**: soporte@ciclopago.com

### Contribución
1. Fork del repositorio
2. Crear feature branch
3. Realizar cambios y tests
4. Submit Pull Request

---

**Nota**: Esta guía está en constante actualización. Para la versión más reciente, visita el repositorio oficial.
