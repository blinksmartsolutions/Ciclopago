@echo off
REM Script de configuración para desarrollo móvil CICLOPAGO (Windows)
REM Ejecutar: scripts\setup_mobile.bat

echo 🚀 Configurando CICLOPAGO para desarrollo móvil...

REM Verificar si Flutter está instalado
flutter --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Flutter no está instalado. Por favor, instala Flutter primero:
    echo    https://flutter.dev/docs/get-started/install/windows
    pause
    exit /b 1
)

echo ✅ Flutter encontrado

REM Verificar si hay dispositivos conectados
echo 📱 Verificando dispositivos conectados...
flutter devices

echo.
echo ⚠️  Si no ves tu dispositivo Android:
echo    1. Activa 'Depuración USB' en Ajustes > Opciones de desarrollador
echo    2. Conecta tu teléfono con cable USB
echo    3. Acepta la autorización en el teléfono
echo.
pause

REM Instalar dependencias de Flutter
echo 📦 Instalando dependencias de Flutter...
flutter pub get
if %errorlevel% neq 0 (
    echo ❌ Error al instalar dependencias
    pause
    exit /b 1
)

REM Generar código
echo 🔧 Generando código...
flutter pub run build_runner build --delete-conflicting-outputs
if %errorlevel% neq 0 (
    echo ⚠️  Advertencia durante la generación de código, continuando...
)

REM Verificar configuración de Firebase
echo 🔥 Verificando configuración de Firebase...
if not exist "android\app\google-services.json" (
    echo ⚠️  No se encontró google-services.json
    echo    La app funcionará pero sin notificaciones push
    echo    Para configurar Firebase:
    echo    1. Crea un proyecto en Firebase Console
    echo    2. Descarga google-services.json
    echo    3. Colócalo en android\app\
)

REM Configurar variables de entorno para móvil
if not exist ".env" (
    echo ⚙️  Configurando variables de entorno para móvil...
    copy .env.mobile .env >nul
    echo ✅ Archivo .env configurado para desarrollo móvil
    echo 📝 IMPORTANTE: Edita .env y reemplaza la IP con tu IP local
)

REM Obtener IP local
echo 🌐 Para conectar desde tu teléfono, necesitas la IP de tu PC:
echo    Ejecuta: ipconfig
echo    Busca 'Dirección IPv4' (generalmente 192.168.x.x)
echo    Reemplaza la IP en el archivo .env

echo.
echo 🎯 Pasos finales:
echo    1. Edita .env y reemplaza 192.168.1.100 con tu IP local
echo    2. Asegúrate que el backend esté corriendo en el puerto 3000
echo    3. Conecta tu teléfono al PC
echo    4. Ejecuta: flutter run
echo.
echo 🚀 ¡Listo para correr CICLOPAGO en tu teléfono!

REM Preguntar si quiere ejecutar ahora
echo.
set /p choice="¿Quieres ejecutar la app ahora? (y/n): "
if /i "%choice%"=="y" (
    echo 🚀 Iniciando CICLOPAGO...
    flutter run
)

pause
