# Flujo de Negocio CICLOPAGO

## Resumen Ejecutivo

CICLOPAGO es una plataforma fintech que automatiza pagos recurrentes, conectando usuarios con sus bancos para ejecutar transacciones programadas de forma segura y eficiente.

## Actores del Sistema

### 1. Usuario Final
- Persona natural o jurídica que utiliza la app
- Configura y gestiona sus pagos recurrentes
- Recibe notificaciones y aprueba transacciones

### 2. Banco Afiliado
- Entidad financiera integrada a la plataforma
- Procesa las transacciones finales
- Proporciona APIs para consulta y ejecución

### 3. Beneficiario
- Receptor final de los pagos
- Puede ser persona natural o empresa
- No interactúa directamente con CICLOPAGO

### 4. Sistema CICLOPAGO
- Orquestador del proceso de pagos
- Gestiona autorizaciones y programación
- Calcula y gestiona comisiones

## Flujo Principal: Configuración de Pago Recurrente

### Paso 1: Registro y Vinculación
```
Usuario → Descarga app → Crea cuenta → Verifica email
Usuario → Vincula cuenta bancaria → Autoriza a CICLOPAGO
Sistema → Valida conexión → Almacena tokens seguros
```

### Paso 2: Configuración del Beneficiario
```
Usuario → Agrega beneficiario → Ingresa datos (teléfono, cuenta)
Sistema → Valida formato → Guarda información
Usuario → Selecciona método de pago (móvil/transferencia)
```

### Paso 3: Programación del Pago
```
Usuario → Configura pago recurrente:
  • Nombre descriptivo
  • Monto fijo o variable
  • Frecuencia (diario, mensual, etc.)
  • Fecha y hora de ejecución
  • Modalidad (automático/optimizado)
  
Sistema → Valida configuración → Programa primer evento
Sistema → Envía confirmación al usuario
```

## Flujos de Ejecución

### 1. Pagos Automáticos
```
Scheduler → Detecta pago programado → Sistema
Sistema → Verifica cuenta bancaria → API Banco
Sistema → Ejecuta transacción → Banco
Banco → Procesa pago → Responde estado
Sistema → Actualiza estado → Calcula comisiones
Sistema → Envía notificación resultado → Usuario
```

### 2. Pagos Optimizados (con aprobación)
```
Scheduler → Detecta pago programado → Sistema
Sistema → Crea evento pendiente → Envía notificación push
Usuario → Recibe notificación → Abre app
Usuario → Revisa detalles → Aprueba o rechaza
Sistema → Procesa respuesta → Ejecuta o cancela
Sistema → Envía confirmación → Usuario
```

## Casos de Uso Detallados

### UC-001: Registro de Usuario
**Actor**: Usuario Final
**Precondiciones**: Dispositivo móvil con internet
**Flujo Principal**:
1. Usuario descarga e instala la app
2. Selecciona "Registrarse"
3. Ingresa datos personales (nombre, email, teléfono)
4. Crea contraseña segura
5. Acepta términos y condiciones
6. Recibe email de verificación
7. Confirma email y activa cuenta

**Postcondiciones**: Cuenta activa y lista para usar

### UC-002: Vinculación de Cuenta Bancaria
**Actor**: Usuario Final
**Precondiciones**: Usuario registrado y autenticado
**Flujo Principal**:
1. Usuario selecciona "Vincular Cuenta"
2. Elige banco afiliado de la lista
3. Ingresa credenciales bancarias
4. Autoriza a CICLOPAGO como ejecutor
5. Sistema valida conexión
6. Almacena tokens de forma segura
7. Confirma vinculación exitosa

**Postcondiciones**: Cuenta bancaria conectada y activa

### UC-003: Creación de Pago Recurrente
**Actor**: Usuario Final
**Precondiciones**: Cuentas bancarias vinculadas
**Flujo Principal**:
1. Usuario selecciona "Nuevo Pago Recurrente"
2. Selecciona beneficiario existente o crea nuevo
3. Configura detalles del pago:
   - Nombre y descripción
   - Monto y moneda
   - Frecuencia y programación
   - Cuenta de origen
   - Modalidad de aprobación
4. Sistema valida configuración
5. Usuario confirma creación
6. Sistema programa primer evento
7. Envía confirmación

**Postcondiciones**: Pago recurrente activo y programado

### UC-004: Aprobación de Pago Optimizado
**Actor**: Usuario Final
**Precondiciones**: Pago optimizado pendiente
**Flujo Principal**:
1. Sistema envía notificación push
2. Usuario recibe alerta en dispositivo
3. Abre app y ve detalles del pago
4. Revisa información (monto, beneficiario, fecha)
5. Selecciona "Aprobar" o "Rechazar"
6. Ingresa razón si rechaza
7. Confirma acción
8. Sistema procesa respuesta

**Postcondiciones**: Pago aprobado para ejecución o cancelado

### UC-005: Gestión de Beneficiarios
**Actor**: Usuario Final
**Precondiciones**: Usuario autenticado
**Flujo Principal**:
1. Usuario accede a sección "Beneficiarios"
2. Selecciona "Agregar Beneficiario"
3. Ingresa datos del beneficiario:
   - Nombre completo
   - Tipo (individual/empresa)
   - Teléfono para pago móvil
   - Datos bancarios si aplica
4. Sistema valida formato de datos
5. Usuario guarda beneficiario
6. Sistema confirma creación

**Postcondiciones**: Beneficiario disponible para pagos

## Reglas de Negocio

### RN-001: Límites de Transacción
- **Monto mínimo**: 1 VES por transacción
- **Monto máximo**: Configurable por usuario (defecto 1M VES)
- **Límite diario**: Configurable por seguridad
- **Límite mensual**: Configurable por usuario

### RN-002: Frecuencias Permitidas
- **Diaria**: A misma hora todos los días
- **Semanal**: Día y hora específicos
- **Mensual**: Día del mes y hora
- **Quincenal**: Dos días específicos del mes
- **Personalizada**: Configuración avanzada

### RN-003: Tiempos de Aprobación
- **Pago móvil**: 60 minutos para aprobar
- **Transferencia**: 120 minutos para aprobar
- **Sin respuesta**: Aplica regla configurada (rechazar/autoejecutar)

### RN-004: Reintentos Automáticos
- **Máximo reintentos**: 3 intentos por defecto
- **Intervalo**: 30 minutos entre intentos
- **Backoff exponencial**: Incrementa tiempo entre reintentos

### RN-005: Cálculo de Comisiones
```
Comisión Banco = (Monto × %Banco) + CargoFijoBanco
Comisión CicloPago = (Monto × %CicloPago) + CargoFijoCicloPago
Monto Neto Beneficiario = Monto - Comisión Banco - Comisión CicloPago
```

## Procesos Críticos

### PC-001: Conciliación Diaria
```
Scheduler → 23:59 → Inicia conciliación
Sistema → Obtiene transacciones del día
Sistema → Compara con respuestas bancarias
Sistema → Identifica discrepancias
Sistema → Genera reporte de conciliación
Sistema → Marca transacciones conciliadas
```

### PC-002: Liquidación Semanal
```
Scheduler → Domingo 23:00 → Inicia liquidación
Sistema → Agrupa transacciones por banco
Sistema → Calcula totales y comisiones
Sistema → Genera settlement semanal
Sistema → Envía reporte al banco
Sistema → Marca como enviado
Sistema → Espera confirmación bancaria
```

### PC-003: Mantenimiento de Sesiones
```
Scheduler → Cada hora → Limpia sesiones expiradas
Sistema → Identifica refresh tokens vencidos
Sistema → Invalida sesiones inactivas
Sistema → Libera recursos
Sistema → Log de limpieza
```

## Manejo de Errores

### Errores de Conexión Bancaria
- **Timeout**: Reintentar con backoff exponencial
- **API no disponible**: Marcar cuenta como temporalmente desconectada
- **Credenciales inválidas**: Notificar usuario para re-autenticar
- **Límite excedido**: Esperar y reintentar

### Errores de Transacción
- **Fondos insuficientes**: Notificar inmediatamente
- **Cuenta destino inválida**: Pausar pago y notificar
- **Error temporal**: Reintentar automáticamente
- **Error permanente**: Cancelar pago y notificar

### Errores de Notificación
- **Push no entregado**: Intentar email/SMS
- **Dispositivo no registrado**: Marcar como inactivo
- **Token inválido**: Solicitar nuevo token

## Métricas KPI

### Métricas de Usuario
- **DAU/MAU**: Daily/Monthly Active Users
- **Retention Rate**: Porcentaje de retención
- **Churn Rate**: Tasa de abandono
- **LTV**: Lifetime Value

### Métricas de Transacción
- **Transaction Volume**: Volumen transaccional
- **Success Rate**: Tasa de éxito
- **Average Ticket**: Ticket promedio
- **Processing Time**: Tiempo de procesamiento

### Métricas Operativas
- **System Uptime**: Disponibilidad del sistema
- **Response Time**: Tiempo de respuesta
- **Error Rate**: Tasa de errores
- **API Performance**: Rendimiento de APIs

## Consideraciones Regulatorias

### Protección de Datos
- **Datos personales**: Encriptados en reposo y tránsito
- **Consentimiento explícito**: Para procesamiento de datos
- **Derechos ARCO**: Acceso, rectificación, cancelación, oposición
- **Notificación de brechas**: En caso de incidentes de seguridad

### Financieras
- **AML/KYC**: Prevención de lavado de dinero
- **Límites operativos**: Cumplimiento normativo
- **Reportes regulatorios**: Transacciones sospechosas
- **Auditorías externas**: Verificación de controles

## Escalabilidad Futura

### Nuevos Bancos
- **Modularidad**: Fácil integración de nuevos bancos
- **API Gateway**: Centralización de conexiones
- **Adaptadores**: Patrones para diferentes APIs bancarias

### Nuevos Métodos de Pago
- **Criptomonedas**: Integración con wallets digitales
- **Tarjetas de crédito**: Procesamiento vía payment gateway
- **Billeteras digitales**: Integración con servicios locales

### Internacionalización
- **Multi-moneda**: Soporte para diferentes divisas
- **Multi-idioma**: Localización de la interfaz
- **Regulaciones locales**: Adaptación a diferentes jurisdicciones
