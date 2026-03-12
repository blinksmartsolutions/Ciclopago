import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { BanksModule } from './modules/banks/banks.module';
import { BankAccountsModule } from './modules/bank-accounts/bank-accounts.module';
import { BeneficiariesModule } from './modules/beneficiaries/beneficiaries.module';
import { RecurringPaymentsModule } from './modules/recurring-payments/recurring-payments.module';
import { PaymentEventsModule } from './modules/payment-events/payment-events.module';
import { ApprovalsModule } from './modules/approvals/approvals.module';
import { TransactionsModule } from './modules/transactions/transactions.module';
import { CommissionsModule } from './modules/commissions/commissions.module';
import { SettlementsModule } from './modules/settlements/settlements.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { AuditModule } from './modules/audit/audit.module';
import { HealthModule } from './modules/health/health.module';

/**
 * Módulo principal de la aplicación
 * Importa todos los módulos de dominio y configuración global
 */
@Module({
  imports: [
    // Configuración global
    ConfigModule.forRoot({
      isGlobal: true, // Disponible en toda la aplicación
      envFilePath: ['.env.local', '.env'], // Cargar archivos de entorno
    }),

    // Módulos base
    PrismaModule,

    // Módulos de dominio
    AuthModule,
    UsersModule,
    BanksModule,
    BankAccountsModule,
    BeneficiariesModule,
    RecurringPaymentsModule,
    PaymentEventsModule,
    ApprovalsModule,
    TransactionsModule,
    CommissionsModule,
    SettlementsModule,
    NotificationsModule,
    DashboardModule,
    AuditModule,
    HealthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
