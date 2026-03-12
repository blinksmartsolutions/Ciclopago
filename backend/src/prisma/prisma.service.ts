import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

/**
 * Servicio Prisma para conexión a base de datos
 * Maneja el ciclo de vida del cliente Prisma con shutdown graceful
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      log: ['query', 'info', 'warn', 'error'],
    });
  }

  /**
   * Inicializar conexión a base de datos cuando el módulo se inicia
   */
  async onModuleInit() {
    await this.$connect();
    console.log('✅ Database connected successfully');
  }

  /**
   * Desconectar de base de datos cuando el módulo se destruye
   */
  async onModuleDestroy() {
    await this.$disconnect();
    console.log('🔌 Database disconnected');
  }

  /**
   * Limpiar base de datos para tests
   */
  async cleanDb() {
    // Orden importante por relaciones
    await this.auditLog.deleteMany();
    await this.notification.deleteMany();
    await this.transactionCommission.deleteMany();
    await this.transactionAttempt.deleteMany();
    await this.transaction.deleteMany();
    await this.paymentEventApproval.deleteMany();
    await this.paymentEvent.deleteMany();
    await this.recurringPaymentScheduleRule.deleteMany();
    await this.recurringPayment.deleteMany();
    await this.beneficiary.deleteMany();
    await this.bankAccountBalance.deleteMany();
    await this.bankAccountToken.deleteMany();
    await this.bankAccountAuthorization.deleteMany();
    await this.bankAccount.deleteMany();
    await this.userSecuritySettings.deleteMany();
    await this.userSession.deleteMany();
    await this.user.deleteMany();
    await this.weeklySettlementDetail.deleteMany();
    await this.settlementReconciliationLog.deleteMany();
    await this.weeklySettlement.deleteMany();
    await this.transactionCommission.deleteMany();
    await this.commissionScheme.deleteMany();
    await this.bank.deleteMany();
  }
}
