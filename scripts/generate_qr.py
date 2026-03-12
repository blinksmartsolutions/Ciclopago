#!/usr/bin/env python3
"""
Script para generar códigos QR para CICLOPAGO
Requiere: pip install qrcode[pil] requests
"""

import qrcode
import qrcode.constants
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers import RoundedModuleDrawer
import socket
import requests
import json
import os
from datetime import datetime

def get_local_ip():
    """Obtener la IP local automáticamente"""
    try:
        # Crear socket para obtener IP
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except:
        return "192.168.1.100"  # IP por defecto

def generate_config_qr(ip_address):
    """Generar QR para configuración de la app"""
    config_data = {
        "server": f"{ip_address}:3000",
        "api_url": f"http://{ip_address}:3000",
        "ws_url": f"ws://{ip_address}:3001",
        "env": "dev",
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat()
    }
    
    # Crear URL personalizada
    qr_data = f"ciclopago://config?data={json.dumps(config_data)}"
    
    # Generar QR con estilo
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
        image_factory=StyledPilImage,
        module_drawer=RoundedModuleDrawer()
    )
    
    qr.add_data(qr_data)
    qr.make(fit=True)
    
    # Crear imagen con colores de la marca
    img = qr.make_image(
        fill_color="#FF6B35",  # Naranja CICLOPAGO
        back_color="#FFFFFF"  # Blanco
    )
    
    # Agregar logo (opcional)
    # Aquí podríamos agregar el logo de CICLOPAGO en el centro
    
    filename = f"qr_config_{ip_address.replace('.', '_')}.png"
    img.save(filename)
    print(f"✅ QR de configuración guardado como: {filename}")
    print(f"📱 Contenido: {qr_data}")
    
    return filename, qr_data

def generate_download_qr(ip_address):
    """Generar QR para descarga de APK"""
    download_url = f"http://{ip_address}:8080/ciclopago.apk"
    
    qr_data = f"ciclopago://download?url={download_url}&version=1.0.0"
    
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    
    qr.add_data(qr_data)
    qr.make(fit=True)
    
    img = qr.make_image(
        fill_color="#4A90E2",  # Azul secundario
        back_color="#FFFFFF"
    )
    
    filename = f"qr_download_{ip_address.replace('.', '_')}.png"
    img.save(filename)
    print(f"✅ QR de descarga guardado como: {filename}")
    print(f"📱 Contenido: {qr_data}")
    
    return filename, qr_data

def generate_wifi_qr(ip_address):
    """Generar QR para configuración WiFi (opcional)"""
    # Esto requeriría nombre y contraseña de la red
    wifi_data = "WIFI:T:WPA;S:TuRedWiFi;P:TuPassword;;"
    
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    
    qr.add_data(wifi_data)
    qr.make(fit=True)
    
    img = qr.make_image(
        fill_color="#28A745",  # Verde
        back_color="#FFFFFF"
    )
    
    filename = f"qr_wifi.png"
    img.save(filename)
    print(f"✅ QR de WiFi guardado como: {filename}")
    
    return filename

def generate_installer_script(ip_address):
    """Genera un script para instalación automática"""
    script_content = f"""@echo off
echo 🚀 Instalación Automática CICLOPAGO
echo =================================
echo.
echo 📱 Escanea los códigos QR con tu teléfono:
echo.
echo 1. QR de Configuración: qr_config_{ip_address.replace('.', '_')}.png
echo 2. QR de Descarga: qr_download_{ip_address.replace('.', '_')}.png
echo.
echo 🌐 Tu IP local: {ip_address}
echo 📡 Backend: http://{ip_address}:3000
echo 📚 API Docs: http://{ip_address}:3000/api/docs
echo.
echo 👤 Usuario de prueba:
echo    Email: test@ciclopago.com
echo    Password: Password123!
echo.
echo ⚠️  Asegúrate que:
echo    1. Tu teléfono y PC estén en la misma red WiFi
echo    2. El backend esté corriendo (backend\\scripts\\start_dev.bat)
echo    3. Tienes una app de escáner de QR instalada
echo.
echo 🔍 Si no tienes escáner de QR, descarga:
echo    - Android: "QR & Barcode Scanner" o similar
echo    - O usa la cámara de tu teléfono (Android 8+)
echo.
echo 📖 Para más ayuda, consulta: QR_SETUP.md
echo.
pause
"""
    
    with open("INSTALACION_QR.bat", "w", encoding="utf-8") as f:
        f.write(script_content)
    
    print("✅ Script de instalación guardado como: INSTALACION_QR.bat")

def check_backend_running(ip_address):
    """Verifica si el backend está corriendo"""
    try:
        response = requests.get(f"http://{ip_address}:3000/api/health", timeout=5)
        if response.status_code == 200:
            print("✅ Backend está corriendo y accesible")
            return True
    except:
        print("⚠️  Backend no está accesible. Asegúrate de iniciarlo con:")
        print("   backend\\scripts\\start_dev.bat")
        return False

def main():
    print("🎯 Generador de Códigos QR - CICLOPAGO")
    print("=====================================")
    print()
    
    # Obtener IP local
    ip_address = get_local_ip()
    print(f"🌐 IP local detectada: {ip_address}")
    print()
    
    # Verificar backend
    check_backend_running(ip_address)
    print()
    
    # Generar QRs
    print("📱 Generando códigos QR...")
    print()
    
    # QR de configuración
    config_file, config_data = generate_config_qr(ip_address)
    print()
    
    # QR de descarga
    download_file, download_data = generate_download_qr(ip_address)
    print()
    
    # QR de WiFi (opcional)
    # generate_wifi_qr(ip_address)
    
    # Script de instalación
    generate_installer_script(ip_address)
    print()
    
    # Instrucciones
    print("🎯 INSTRUCCIONES:")
    print("================")
    print()
    print("1. 🚀 Inicia el backend:")
    print("   backend\\scripts\\start_dev.bat")
    print()
    print("2. 📱 Escanea los QRs con tu teléfono:")
    print(f"   • Configuración: {config_file}")
    print(f"   • Descarga: {download_file}")
    print()
    print("3. 🔗 La app se configurará automáticamente")
    print()
    print("4. 👤 Usa el usuario de prueba:")
    print("   Email: test@ciclopago.com")
    print("   Password: Password123!")
    print()
    print("📁 Archivos generados:")
    print(f"   • {config_file}")
    print(f"   • {download_file}")
    print("   • INSTALACION_QR.bat")
    print()
    print("🌐 URLs generadas:")
    print(f"   • Backend: http://{ip_address}:3000")
    print(f"   • API Docs: http://{ip_address}:3000/api/docs")
    print()
    print("✅ ¡Listo para probar CICLOPAGO vía QR!")

if __name__ == "__main__":
    # Verificar dependencias
    try:
        import qrcode
    except ImportError:
        print("❌ Instala las dependencias primero:")
        print("   pip install qrcode[pil] requests")
        exit(1)
    
    main()
