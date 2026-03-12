@echo off
REM Script para generar códigos QR para CICLOPAGO
REM Ejecutar: scripts\generate_qr.bat

echo 🎯 Generador de Códigos QR - CICLOPAGO
echo =====================================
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
echo 📱 Generando códigos QR...
echo.
python scripts\generate_qr.py

echo.
echo 🎯 ¡Listos los códigos QR!
echo.
echo 📁 Los archivos QR se han guardado en la carpeta principal.
echo 📱 Escanea los QRs con tu teléfono para configurar la app.
echo.
echo 📖 Si no tienes escáner de QR, puedes usar:
echo    • La cámara de tu teléfono (Android 8+)
echo    • Google Lens
echo    • Apps como "QR & Barcode Scanner"
echo.
pause
