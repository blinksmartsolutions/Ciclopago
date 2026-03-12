#!/bin/bash

# Script de configuración para desarrollo móvil CICLOPAGO
# Ejecutar: bash scripts/setup_mobile.sh

echo "🚀 Configurando CICLOPAGO para desarrollo móvil..."

# Verificar si Flutter está instalado
if ! command -v flutter &> /dev/null; then
    echo "❌ Flutter no está instalado. Por favor, instala Flutter primero:"
    echo "   https://flutter.dev/docs/get-started/install/windows"
    exit 1
fi

echo "✅ Flutter encontrado"

# Verificar si hay dispositivos conectados
echo "📱 Verificando dispositivos conectados..."
flutter devices

if ! flutter devices | grep -q "android"; then
    echo "⚠️  No se detectaron dispositivos Android."
    echo "   Asegúrate de:"
    echo "   1. Tener 'Depuración USB' activada en tu teléfono"
    echo "   2. Conectar el teléfono con cable USB"
    echo "   3. Aceptar la autorización en el teléfono"
    echo ""
    echo "   Presiona Enter para continuar de todos modos..."
    read
fi

# Instalar dependencias de Flutter
echo "📦 Instalando dependencias de Flutter..."
flutter pub get

# Generar código (para Riverpod, JSON serialization, etc.)
echo "🔧 Generando código..."
flutter pub run build_runner build --delete-conflicting-outputs

# Verificar configuración de Firebase
echo "🔥 Verificando configuración de Firebase..."
if [ ! -f "android/app/google-services.json" ]; then
    echo "⚠️  No se encontró google-services.json"
    echo "   La app funcionará pero sin notificaciones push"
    echo "   Para configurar Firebase:"
    echo "   1. Crea un proyecto en Firebase Console"
    echo "   2. Descarga google-services.json"
    echo "   3. Colócalo en android/app/"
fi

# Configurar variables de entorno para móvil
if [ ! -f ".env" ]; then
    echo "⚙️  Configurando variables de entorno para móvil..."
    cp .env.mobile .env
    echo "✅ Archivo .env configurado para desarrollo móvil"
    echo "📝 IMPORTANTE: Edita .env y reemplaza la IP con tu IP local"
fi

# Obtener IP local (sugerencia)
echo "🌐 Para conectar desde tu teléfono, necesitas la IP de tu PC:"
echo "   Ejecuta en Windows: ipconfig"
echo "   Busca 'Dirección IPv4' (generalmente 192.168.x.x)"
echo "   Reemplaza la IP en el archivo .env"

echo ""
echo "🎯 Pasos finales:"
echo "   1. Edita .env y reemplaza 192.168.1.100 con tu IP local"
echo "   2. Asegúrate que el backend esté corriendo en el puerto 3000"
echo "   3. Conecta tu teléfono al PC"
echo "   4. Ejecuta: flutter run"
echo ""
echo "🚀 ¡Listo para correr CICLOPAGO en tu teléfono!"

# Preguntar si quiere ejecutar ahora
echo ""
read -p "¿Quieres ejecutar la app ahora? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🚀 Iniciando CICLOPAGO..."
    flutter run
fi
