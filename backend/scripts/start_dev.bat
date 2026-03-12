@echo off
REM Script para iniciar backend en modo desarrollo
REM Ejecutar: scripts\start_dev.bat

echo 🚀 Iniciando backend CICLOPAGO...

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js no está instalado. Por favor, instala Node.js desde:
    echo    https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js encontrado

REM Verificar si Docker está corriendo
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker no está instalado. Por favor, instala Docker Desktop desde:
    echo    https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

echo ✅ Docker encontrado

REM Verificar si Docker Desktop está corriendo
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Desktop no está corriendo. Por favor, inicia Docker Desktop.
    pause
    exit /b 1
)

echo ✅ Docker Desktop corriendo

REM Iniciar servicios de base de datos
echo 📦 Iniciando PostgreSQL y Redis...
docker-compose up -d postgres redis
if %errorlevel% neq 0 (
    echo ❌ Error al iniciar contenedores de base de datos
    pause
    exit /b 1
)

REM Esperar a que los contenedores estén listos
echo ⏳ Esperando a que los servicios estén listos...
timeout /t 10 /nobreak >nul

REM Verificar conexión a la base de datos
echo 🔍 Verificando conexión a la base de datos...
docker exec ciclopago-postgres pg_isready -U ciclopago_user -d ciclopago >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ No se puede conectar a PostgreSQL
    echo    Verificando logs...
    docker-compose logs postgres
    pause
    exit /b 1
)

echo ✅ Base de datos conectada

REM Instalar dependencias de Node.js
if not exist "node_modules" (
    echo 📦 Instalando dependencias de Node.js...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Error al instalar dependencias
        pause
        exit /b 1
    )
)

REM Configurar variables de entorno
if not exist ".env" (
    echo ⚙️  Configurando variables de entorno...
    copy .env.example .env >nul
    echo ✅ Archivo .env configurado
)

REM Generar cliente Prisma
echo 🔧 Generando cliente Prisma...
npx prisma generate
if %errorlevel% neq 0 (
    echo ❌ Error al generar cliente Prisma
    pause
    exit /b 1
)

REM Ejecutar migraciones
echo 🗄️  Ejecutando migraciones de base de datos...
npx prisma migrate dev --name init
if %errorlevel% neq 0 (
    echo ⚠️  Las migraciones ya existen o hubo un error, continuando...
)

REM Poblar base de datos (seed)
echo 🌱 Poblando base de datos con datos de ejemplo...
npx prisma db seed
if %errorlevel% neq 0 (
    echo ⚠️  Error en el seed, pero continuando...
)

REM Iniciar servidor de desarrollo
echo 🚀 Iniciando servidor de desarrollo...
echo 📡 El servidor estará disponible en: http://localhost:3000
echo 📚 Documentación API: http://localhost:3000/api/docs
echo.
echo ⚠️  Mantén esta ventana abierta mientras desarrolles
echo ⚠️  Presiona Ctrl+C para detener el servidor
echo.

npm run start:dev

pause
