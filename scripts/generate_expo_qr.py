#!/usr/bin/env python3
"""
Script para generar códigos QR para CICLOPAGO con Expo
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
import subprocess
import webbrowser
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

def generate_expo_qr(ip_address):
    """Generar QR para configuración de app Expo"""
    
    # URL de Expo Go con configuración
    expo_config = {
        "server": f"{ip_address}:3000",
        "api_url": f"http://{ip_address}:3000",
        "ws_url": f"ws://{ip_address}:3001",
        "env": "dev",
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat()
    }
    
    # Crear URL personalizada para deep linking
    qr_data = f"exp://192.168.1.100:8081?config={json.dumps(expo_config)}"
    
    # Generar QR con estilo
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    
    qr.add_data(qr_data)
    qr.make(fit=True)
    
    # Crear imagen con colores de la marca
    img = qr.make_image(
        fill_color="#FF6B35",  # Naranja CICLOPAGO
        back_color="#FFFFFF"  # Blanco
    )
    
    filename = f"qr_expo_{ip_address.replace('.', '_')}.png"
    img.save(filename)
    print(f"✅ QR de Expo generado como: {filename}")
    print(f"📱 Contenido: {qr_data}")
    
    return filename, qr_data

def generate_backend_qr(ip_address):
    """Generar QR para configuración del backend"""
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
    
    filename = f"qr_backend_{ip_address.replace('.', '_')}.png"
    img.save(filename)
    print(f"✅ QR de Backend generado como: {filename}")
    print(f"📱 Contenido: {qr_data}")
    
    return filename, qr_data

def start_expo_development():
    """Inicia el servidor de desarrollo de Expo"""
    print("🚀 Iniciando servidor de desarrollo de Expo...")
    
    try:
        # Cambiar al directorio frontend_expo
        os.chdir("frontend_expo")
        
        # Iniciar Expo Development Server
        result = subprocess.run(["npx", "expo", "start", "--web", "--port", "8081"], 
                             capture_output=True, text=True)
        
        if result.returncode == 0:
            print("✅ Servidor Expo iniciado correctamente")
            return True
        else:
            print(f"❌ Error al iniciar Expo: {result.stderr}")
            return False
            
    except FileNotFoundError:
        print("❌ Expo CLI no encontrado. Instalando...")
        subprocess.run(["npm", "install", "-g", "expo-cli"])
        return start_expo_development()
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def check_dependencies():
    """Verificar si las dependencias están instaladas"""
    try:
        import qrcode
        import requests
        return True
    except ImportError:
        print("❌ Instalando dependencias necesarias...")
        subprocess.run(["pip", "install", "qrcode[pil]", "requests"])
        return True

def main():
    print("🎯 Generador de QR para CICLOPAGO con Expo")
    print("==========================================")
    print()
    
    # Verificar dependencias
    check_dependencies()
    
    # Obtener IP local
    ip_address = get_local_ip()
    print(f"🌐 IP local detectada: {ip_address}")
    print()
    
    # Verificar backend
    print("🔍 Verificando backend...")
    try:
        response = requests.get(f"http://{ip_address}:3000/api/health", timeout=5)
        if response.status_code == 200:
            print("✅ Backend está corriendo y accesible")
        else:
            print("⚠️  Backend respondió con error")
    except:
        print("⚠️  Backend no está accesible. Asegúrate de iniciarlo con:")
        print("   backend\\scripts\\start_dev.bat")
    print()
    
    # Generar QRs
    print("📱 Generando códigos QR...")
    print()
    
    # QR de Expo
    expo_file, expo_data = generate_expo_qr(ip_address)
    print()
    
    # QR de Backend
    backend_file, backend_data = generate_backend_qr(ip_address)
    print()
    
    # Instrucciones
    print("🎯 INSTRUCCIONES PARA EXPO GO:")
    print("================================")
    print()
    print("📲 PASO 1: Instalar Expo Go")
    print("   • Busca 'Expo Go' en Google Play Store")
    print("   • O escanea este QR:")
    print("   https://play.google.com/store/apps/details?id=host.exp.exponent")
    print()
    print("📱 PASO 2: Iniciar servidor Expo")
    print("   • Ejecuta: cd frontend_expo && npx expo start")
    print("   • El servidor iniciará en http://localhost:8081")
    print()
    print("📸 PASO 3: Escanear QR de Expo")
    print("   • Abre Expo Go en tu teléfono")
    print("   • Escanea el QR naranja generado")
    print("   • La app se descargará automáticamente")
    print()
    print("⚙️  PASO 4: Configurar conexión")
    print("   • Dentro de la app, escanea el QR azul")
    print("   • O ingresa manualmente la IP: {ip_address}")
    print()
    print("🎯 PASO 5: Probar la app")
    print("   • Usa el usuario de prueba:")
    print("     Email: test@ciclopago.com")
    print("     Password: Password123!")
    print()
    print("📁 Archivos generados:")
    print(f"   • {expo_file} (QR para Expo Go)")
    print(f"   • {backend_file} (QR para configuración)")
    print()
    print("🌐 URLs importantes:")
    print(f"   • Backend: http://{ip_address}:3000")
    print(f"   • API Docs: http://{ip_address}:3000/api/docs")
    print(f"   • Expo Dev: http://localhost:8081")
    print()
    
    # Preguntar si quiere iniciar Expo
    response = input("¿Quieres iniciar el servidor de Expo ahora? (y/n): ")
    if response.lower() == 'y':
        print("🚀 Iniciando servidor de Expo...")
        print("📱 Escanea el QR de Expo Go con tu teléfono")
        print("⚠️  Mantén esta ventana abierta mientras desarrollas")
        print()
        
        # Cambiar al directorio frontend_expo y iniciar Expo
        os.chdir("frontend_expo")
        subprocess.run(["npx", "expo", "start", "--web", "--port", "8081"])
    
    print()
    print("✅ ¡Listo para probar CICLOPAGO con Expo!")

if __name__ == "__main__":
    main()
