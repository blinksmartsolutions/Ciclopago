import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { PrismaService } from './prisma/prisma.service';

/**
 * Bootstrap de la aplicación NestJS
 * Configura swagger, pipes globales y conexión a base de datos
 */
async function bootstrap() {
  // Crear instancia de la aplicación
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug'],
  });

  // Obtener servicio de configuración
  const configService = app.get(ConfigService);

  // Configurar CORS para desarrollo
  app.enableCors({
    origin: [
      'http://localhost:3000', // Frontend web
      'http://localhost:8080', // Frontend móvil (simulador)
      // Agregar dominios de producción aquí
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    credentials: true,
  });

  // Configurar pipes de validación globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remover propiedades no definidas en DTO
      forbidNonWhitelisted: true, // Rechazar propiedades no definidas
      transform: true, // Transformar tipos automáticamente
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Configurar prefijo global de API
  app.setGlobalPrefix('api');

  // Configurar documentación Swagger
  const config = new DocumentBuilder()
    .setTitle('CICLOPAGO API')
    .setDescription('API para sistema de pagos recurrentes CICLOPAGO')
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('Authentication', 'Gestión de autenticación y usuarios')
    .addTag('Users', 'Gestión de usuarios')
    .addTag('Banks', 'Catálogo de bancos')
    .addTag('Bank Accounts', 'Cuentas bancarias vinculadas')
    .addTag('Beneficiaries', 'Gestión de beneficiarios')
    .addTag('Recurring Payments', 'Pagos recurrentes')
    .addTag('Payment Events', 'Eventos de pago')
    .addTag('Approvals', 'Centro de aprobaciones')
    .addTag('Transactions', 'Historial de transacciones')
    .addTag('Commissions', 'Gestión de comisiones')
    .addTag('Settlements', 'Liquidaciones semanales')
    .addTag('Notifications', 'Centro de notificaciones')
    .addTag('Dashboard', 'Dashboard y resúmenes')
    .addTag('Health', 'Health checks')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Obtener servicio Prisma para shutdown graceful
  const prismaService = app.get(PrismaService);

  // Configurar shutdown graceful
  process.on('beforeExit', async () => {
    await prismaService.$disconnect();
  });

  // Iniciar servidor
  const port = configService.get<number>('PORT') || 3000;
  await app.listen(port);

  console.log(`🚀 CICLOPAGO API running on port ${port}`);
  console.log(`📚 Swagger docs available at http://localhost:${port}/api/docs`);
}

bootstrap();
