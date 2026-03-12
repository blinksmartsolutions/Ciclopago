@echo off
REM Script para generar códigos QR para CICLOPAGO con Expo
REM Ejecutar: scripts\generate_expo_qr.bat

echo 🎯 Generador de QR para CICLOPAGO con Expo
echo ==========================================
echo.

REM Verificar si Python está instalado
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python no está instalado. Por favor:
    echo    1. Descarga Python desde https://www.python.org/
    echo    2. Instala marcando "Add Python to PATH"
    echo    3. Reinicia tu terminal
    pause
    exit /b 1
)

echo ✅ Python encontrado

REM Instalar dependencias si es necesario
echo 📦 Verificando dependencias...
python -c "import qrcode, requests" >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Instalando dependencias necesarias...
    pip install qrcode[pil] requests
    if %errorlevel% neq 0 (
        echo ❌ Error al instalar dependencias
        pause
        exit /b 1
    )
)

echo ✅ Dependencias listas

REM Ejecutar el script Python
echo 📱 Generando códigos QR para Expo...
echo.
python scripts\generate_expo_qr.py

echo.
echo 🎯 ¡Listos los códigos QR para Expo!
echo.
echo 📁 Los archivos QR se han guardado en la carpeta principal.
echo 📱 Escanea el QR NARANJA con Expo Go para descargar la app.
echo 📱 Escanea el QR AZUL para configurar la conexión al backend.
echo.
echo 📖 Si no tienes Expo Go, descárgalo desde:
echo    https://play.google.com/store/apps/details?id=host.exp.exponent
echo.
pause
