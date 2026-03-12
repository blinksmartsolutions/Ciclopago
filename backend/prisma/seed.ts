import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

/**
 * Script de seed para poblar la base de datos con datos iniciales
 * Crea bancos, usuarios demo, beneficiarios y pagos recurrentes de ejemplo
 */
async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  try {
    // Limpiar datos existentes (solo en desarrollo)
    if (process.env.NODE_ENV === 'development') {
      await cleanDatabase();
    }

    // Crear bancos afiliados
    const banks = await createBanks();
    console.log(`✅ ${banks.length} bancos creados`);

    // Crear esquemas de comisión
    const commissionSchemes = await createCommissionSchemes(banks);
    console.log(`✅ ${commissionSchemes.length} esquemas de comisión creados`);

    // Crear usuarios demo
    const users = await createUsers();
    console.log(`✅ ${users.length} usuarios creados`);

    // Crear cuentas bancarias
    const bankAccounts = await createBankAccounts(users, banks);
    console.log(`✅ ${bankAccounts.length} cuentas bancarias creadas`);

    // Crear beneficiarios
    const beneficiaries = await createBeneficiaries(users);
    console.log(`✅ ${beneficiaries.length} beneficiarios creados`);

    // Crear pagos recurrentes
    const recurringPayments = await createRecurringPayments(
      users,
      beneficiaries,
      bankAccounts,
    );
    console.log(`✅ ${recurringPayments.length} pagos recurrentes creados`);

    // Crear eventos de pago de ejemplo
    const paymentEvents = await createPaymentEvents(recurringPayments);
    console.log(`✅ ${paymentEvents.length} eventos de pago creados`);

    // Crear transacciones de ejemplo
    const transactions = await createTransactions(paymentEvents, bankAccounts);
    console.log(`✅ ${transactions.length} transacciones creadas`);

    // Crear notificaciones de ejemplo
    const notifications = await createNotifications(users);
    console.log(`✅ ${notifications.length} notificaciones creadas`);

    console.log('🎉 Seed completado exitosamente');
  } catch (error) {
    console.error('❌ Error durante el seed:', error);
    throw error;
  }
}

/**
 * Limpiar base de datos (solo para desarrollo)
 */
async function cleanDatabase() {
  console.log('🧹 Limpiando base de datos...');

  // Orden importante por relaciones
  await prisma.notification.deleteMany();
  await prisma.transactionCommission.deleteMany();
  await prisma.transactionAttempt.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.paymentEventApproval.deleteMany();
  await prisma.paymentEvent.deleteMany();
  await prisma.recurringPaymentScheduleRule.deleteMany();
  await prisma.recurringPayment.deleteMany();
  await prisma.beneficiary.deleteMany();
  await prisma.bankAccountBalance.deleteMany();
  await prisma.bankAccountToken.deleteMany();
  await prisma.bankAccountAuthorization.deleteMany();
  await prisma.bankAccount.deleteMany();
  await prisma.userSecuritySettings.deleteMany();
  await prisma.userSession.deleteMany();
  await prisma.user.deleteMany();
  await prisma.weeklySettlementDetail.deleteMany();
  await prisma.settlementReconciliationLog.deleteMany();
  await prisma.weeklySettlement.deleteMany();
  await prisma.transactionCommission.deleteMany();
  await prisma.commissionScheme.deleteMany();
  await prisma.bank.deleteMany();
}

/**
 * Crear bancos afiliados
 */
async function createBanks() {
  const banksData = [
    {
      name: 'Banco Mercantil',
      code: '0102',
      logoUrl: 'https://via.placeholder.com/150x150/FF6B35/FFFFFF?text=BM',
      apiBaseUrl: 'https://api.mercantil.com.ve',
      isActive: true,
    },
    {
      name: 'Banco Provincial',
      code: '0108',
      logoUrl: 'https://via.placeholder.com/150x150/4A90E2/FFFFFF?text=BP',
      apiBaseUrl: 'https://api.provincial.com.ve',
      isActive: true,
    },
    {
      name: 'Banco Venezolano de Crédito',
      code: '0104',
      logoUrl: 'https://via.placeholder.com/150x150/28A745/FFFFFF?text=BVC',
      apiBaseUrl: 'https://api.bvc.com.ve',
      isActive: true,
    },
    {
      name: 'Banco Nacional de Crédito',
      code: '0191',
      logoUrl: 'https://via.placeholder.com/150x150/DC3545/FFFFFF?text=BNC',
      apiBaseUrl: 'https://api.bnc.com.ve',
      isActive: true,
    },
  ];

  return Promise.all(
    banksData.map((bank) =>
      prisma.bank.create({
        data: bank,
      }),
    ),
  );
}

/**
 * Crear esquemas de comisión
 */
async function createCommissionSchemes(banks: any[]) {
  const schemes = [];

  for (const bank of banks) {
    // Comisión para pago móvil
    schemes.push(
      prisma.commissionScheme.create({
        data: {
          bankId: bank.id,
          paymentMethod: 'MOBILE_PAYMENT',
          bankFeePercent: 0.5, // 0.5%
          bankFeeFixed: 0.5, // 0.5 VES fijo
          ciclopagoFeePercent: 0.1, // 0.1%
          ciclopagoFeeFixed: 0.2, // 0.2 VES fijo
          minAmount: 1.0,
          maxAmount: 10000.0,
          isActive: true,
        },
      }),
    );

    // Comisión para transferencia bancaria
    schemes.push(
      prisma.commissionScheme.create({
        data: {
          bankId: bank.id,
          paymentMethod: 'BANK_TRANSFER',
          bankFeePercent: 0.3, // 0.3%
          bankFeeFixed: 1.0, // 1.0 VES fijo
          ciclopagoFeePercent: 0.15, // 0.15%
          ciclopagoFeeFixed: 0.3, // 0.3 VES fijo
          minAmount: 5.0,
          maxAmount: 50000.0,
          isActive: true,
        },
      }),
    );
  }

  return Promise.all(schemes);
}

/**
 * Crear usuarios demo
 */
async function createUsers() {
  const usersData = [
    {
      email: 'juan.perez@ciclopago.com',
      firstName: 'Juan',
      lastName: 'Pérez',
      phone: '+584141234567',
      password: await bcrypt.hash('Password123!', 12),
      status: 'ACTIVE',
    },
    {
      email: 'maria.gonzalez@ciclopago.com',
      firstName: 'María',
      lastName: 'González',
      phone: '+584247654321',
      password: await bcrypt.hash('Password123!', 12),
      status: 'ACTIVE',
    },
  ];

  const users = await Promise.all(
    usersData.map((userData) =>
      prisma.user.create({
        data: userData,
      }),
    ),
  );

  // Crear configuración de seguridad para cada usuario
  for (const user of users) {
    await prisma.userSecuritySettings.create({
      data: {
        userId: user.id,
        biometricEnabled: false,
        twoFactorEnabled: false,
        maxTransactionAmount: 1000000.0,
      },
    });
  }

  return users;
}

/**
 * Crear cuentas bancarias
 */
async function createBankAccounts(users: any[], banks: any[]) {
  const accounts = [];

  // Cuentas para Juan Pérez
  accounts.push(
    prisma.bankAccount.create({
      data: {
        userId: users[0].id,
        bankId: banks[0].id, // Banco Mercantil
        accountNumber: '****1234',
        accountType: 'AHORRO',
        accountHolderName: 'Juan Pérez',
        nickname: 'Cuenta Principal Mercantil',
        status: 'CONNECTED',
        lastSyncAt: new Date(),
      },
    }),
    prisma.bankAccount.create({
      data: {
        userId: users[0].id,
        bankId: banks[1].id, // Banco Provincial
        accountNumber: '****5678',
        accountType: 'CORRIENTE',
        accountHolderName: 'Juan Pérez',
        nickname: 'Cuenta Provincial',
        status: 'CONNECTED',
        lastSyncAt: new Date(),
      },
    }),
  );

  // Cuentas para María González
  accounts.push(
    prisma.bankAccount.create({
      data: {
        userId: users[1].id,
        bankId: banks[2].id, // BVC
        accountNumber: '****9012',
        accountType: 'AHORRO',
        accountHolderName: 'María González',
        nickname: 'Ahorros BVC',
        status: 'CONNECTED',
        lastSyncAt: new Date(),
      },
    }),
  );

  const createdAccounts = await Promise.all(accounts);

  // Crear saldos para cada cuenta
  for (const account of createdAccounts) {
    await prisma.bankAccountBalance.create({
      data: {
        bankAccountId: account.id,
        balance: Math.floor(Math.random() * 100000) + 10000, // Saldo aleatorio entre 10k y 110k
        availableBalance: Math.floor(Math.random() * 80000) + 5000, // Saldo disponible
        currency: 'VES',
        source: 'REAL',
      },
    });

    // Crear autorización para cada cuenta
    await prisma.bankAccountAuthorization.create({
      data: {
        bankAccountId: account.id,
        authorizationType: 'PAYMENT_EXECUTION',
        status: 'GRANTED',
        grantedAt: new Date(),
        permissions: ['READ_BALANCE', 'EXECUTE_PAYMENT', 'GET_TRANSACTIONS'],
      },
    });
  }

  return createdAccounts;
}

/**
 * Crear beneficiarios
 */
async function createBeneficiaries(users: any[]) {
  const beneficiariesData = [
    // Beneficiarios de Juan Pérez
    {
      userId: users[0].id,
      name: 'Electricidad de Caracas',
      type: 'BUSINESS',
      phone: '+582124261111',
      email: 'servicio@eleccaracas.com',
      notes: 'Pago mensual de servicio eléctrico',
    },
    {
      userId: users[0].id,
      name: 'CANTV',
      type: 'BUSINESS',
      phone: '+582125000000',
      email: 'facturacion@cantv.com.ve',
      notes: 'Pago de servicio de internet y teléfono',
    },
    {
      userId: users[0].id,
      name: 'Ana López',
      type: 'INDIVIDUAL',
      phone: '+584129876543',
      email: 'ana.lopez@gmail.com',
      notes: 'Alquiler mensual',
    },
    // Beneficiarios de María González
    {
      userId: users[1].id,
      name: 'Movilnet',
      type: 'BUSINESS',
      phone: '+582122000000',
      email: 'clientes@movilnet.com.ve',
      notes: 'Recarga mensual del plan móvil',
    },
    {
      userId: users[1].id,
      name: 'Carlos Rodríguez',
      type: 'INDIVIDUAL',
      phone: '+584161112223',
      notes: 'Pago de suscripción Netflix',
    },
  ];

  return Promise.all(
    beneficiariesData.map((beneficiary) =>
      prisma.beneficiary.create({
        data: beneficiary,
      }),
    ),
  );
}

/**
 * Crear pagos recurrentes
 */
async function createRecurringPayments(
  users: any[],
  beneficiaries: any[],
  bankAccounts: any[],
) {
  const paymentsData = [
    // Pagos de Juan Pérez
    {
      userId: users[0].id,
      beneficiaryId: beneficiaries[0].id, // Electricidad de Caracas
      bankAccountId: bankAccounts[0].id, // Cuenta Mercantil
      name: 'Pago Electricidad',
      description: 'Pago mensual del servicio eléctrico',
      paymentMethod: 'MOBILE_PAYMENT',
      amount: 25.50,
      frequency: 'MONTHLY',
      approvalMode: 'AUTOMATIC',
      status: 'ACTIVE',
      startDate: new Date('2024-01-01'),
      executionTime: '09:00',
      maxRetries: 3,
      retryDelayMinutes: 30,
      approvalTimeoutMinutes: 60,
      noResponseRule: 'REJECT',
    },
    {
      userId: users[0].id,
      beneficiaryId: beneficiaries[2].id, // Ana López
      bankAccountId: bankAccounts[1].id, // Cuenta Provincial
      name: 'Alquiler Apartamento',
      description: 'Pago mensual de alquiler',
      paymentMethod: 'BANK_TRANSFER',
      amount: 500.00,
      frequency: 'MONTHLY',
      approvalMode: 'OPTIMIZED',
      status: 'ACTIVE',
      startDate: new Date('2024-01-05'),
      executionTime: '10:00',
      maxRetries: 3,
      retryDelayMinutes: 60,
      approvalTimeoutMinutes: 120,
      noResponseRule: 'REJECT',
    },
    // Pagos de María González
    {
      userId: users[1].id,
      beneficiaryId: beneficiaries[3].id, // Movilnet
      bankAccountId: bankAccounts[2].id, // Cuenta BVC
      name: 'Plan Móvil Movilnet',
      description: 'Recarga mensual del plan móvil ilimitado',
      paymentMethod: 'MOBILE_PAYMENT',
      amount: 15.00,
      frequency: 'MONTHLY',
      approvalMode: 'AUTOMATIC',
      status: 'ACTIVE',
      startDate: new Date('2024-01-15'),
      executionTime: '08:00',
      maxRetries: 2,
      retryDelayMinutes: 15,
      approvalTimeoutMinutes: 30,
      noResponseRule: 'AUTOEXECUTE',
    },
  ];

  return Promise.all(
    paymentsData.map((payment) =>
      prisma.recurringPayment.create({
        data: payment,
      }),
    ),
  );
}

/**
 * Crear eventos de pago
 */
async function createPaymentEvents(recurringPayments: any[]) {
  const events = [];

  // Crear algunos eventos de pago históricos y futuros
  for (const payment of recurringPayments) {
    // Evento completado (hace 5 días)
    events.push(
      prisma.paymentEvent.create({
        data: {
          recurringPaymentId: payment.id,
          scheduledDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          executionDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          amount: payment.amount,
          status: 'COMPLETED',
          processedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          bankReference: `BANK-${Math.random().toString(36).substr(2, 9)}`,
        },
      }),
    );

    // Evento programado (en 3 días)
    events.push(
      prisma.paymentEvent.create({
        data: {
          recurringPaymentId: payment.id,
          scheduledDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          amount: payment.amount,
          status: 'SCHEDULED',
        },
      }),
    );

    // Si es pago optimizado, crear aprobación pendiente
    if (payment.approvalMode === 'OPTIMIZED') {
      events.push(
        prisma.paymentEvent.create({
          data: {
            recurringPaymentId: payment.id,
            scheduledDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
            amount: payment.amount,
            status: 'PENDING_APPROVAL',
            approval: {
              create: {
                status: 'PENDING',
                responseDeadline: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 horas
              },
            },
          },
        }),
      );
    }
  }

  return Promise.all(events);
}

/**
 * Crear transacciones
 */
async function createTransactions(paymentEvents: any[], bankAccounts: any[]) {
  const transactions = [];

  for (const event of paymentEvents) {
    if (event.status === 'COMPLETED') {
      const transaction = await prisma.transaction.create({
        data: {
          paymentEventId: event.id,
          bankAccountId: bankAccounts[0].id,
          amount: event.amount,
          status: 'COMPLETED',
          bankReference: `TXN-${Math.random().toString(36).substr(2, 9)}`,
          bankResponseCode: '000',
          bankResponseMessage: 'Transacción aprobada',
          processedAt: event.completedAt,
          completedAt: event.completedAt,
        },
      });

      // Crear intento de transacción
      await prisma.transactionAttempt.create({
        data: {
          transactionId: transaction.id,
          attemptNumber: 1,
          status: 'SUCCESS',
          processingTimeMs: Math.floor(Math.random() * 2000) + 500,
          startedAt: new Date(event.completedAt!.getTime() - 1000),
          completedAt: event.completedAt,
        },
      });

      transactions.push(transaction);
    }
  }

  return transactions;
}

/**
 * Crear notificaciones
 */
async function createNotifications(users: any[]) {
  const notifications = [
    // Notificaciones para Juan Pérez
    {
      userId: users[0].id,
      type: 'PAYMENT_APPROVAL_REQUIRED',
      title: 'Aprobación Requerida',
      message: 'Tu pago de Alquiler Apartamento requiere tu aprobación',
      channel: 'PUSH',
      status: 'SENT',
      sentAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      deliveredAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      userId: users[0].id,
      type: 'PAYMENT_COMPLETED',
      title: 'Pago Completado',
      message: 'Tu pago de Electricidad ha sido procesado exitosamente',
      channel: 'PUSH',
      status: 'READ',
      sentAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      deliveredAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      readAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    },
    // Notificaciones para María González
    {
      userId: users[1].id,
      type: 'ACCOUNT_CONNECTED',
      title: 'Cuenta Conectada',
      message: 'Tu cuenta del BVC ha sido conectada exitosamente',
      channel: 'PUSH',
      status: 'READ',
      sentAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      deliveredAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      readAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    },
  ];

  return Promise.all(
    notifications.map((notification) =>
      prisma.notification.create({
        data: notification,
      }),
    ),
  );
}

// Ejecutar el seed
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
