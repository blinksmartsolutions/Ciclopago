@echo off
REM Script para obtener la IP local y configurar el frontend
REM Ejecutar: scripts\get_ip.bat

echo 🌐 Obteniendo tu IP local...

REM Obtener la IP IPv4 local
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "ipv4"') do (
    for /f "tokens=1" %%b in ("%%a") do (
        set "ip=%%b"
        goto :found
    )
)

:found
REM Limpiar la IP (quitar espacios)
set ip=%ip: =%

REM Si no se encontró IPv4, intentar con otro método
if "%ip%"=="" (
    echo ⚠️  No se pudo obtener la IP automáticamente
    echo    Por favor, ejecuta ipconfig manualmente y busca tu IPv4
    echo    Generalmente es algo como 192.168.x.x
    echo.
    set /p ip="Ingresa tu IP local: "
)

echo ✅ Tu IP local es: %ip%

REM Configurar el archivo .env del frontend
echo ⚙️  Configurando frontend para usar tu IP...

if exist "frontend\.env" (
    echo 📝 Actualizando archivo .env existente...
) else (
    echo 📝 Creando nuevo archivo .env...
    copy "frontend\.env.mobile" "frontend\.env" >nul
)

REM Reemplazar la IP en el archivo .env
powershell -Command "(Get-Content frontend\.env) -replace '192\.168\.1\.100', '%ip%' | Set-Content frontend\.env"

echo ✅ Frontend configurado para usar IP: %ip%
echo.
echo 📱 Ahora puedes conectar tu teléfono a esta red WiFi
echo    y ejecutar la app con: flutter run
echo.
echo 🚀 Backend debe estar corriendo en: http://%ip%:3000
echo.
echo ⚠️  Asegúrate de:
echo    1. Backend corriendo (scripts\start_dev.bat)
echo    2. Teléfono conectado por USB con depuración USB activada
echo    3. Teléfono y PC en la misma red WiFi
echo.

pause
