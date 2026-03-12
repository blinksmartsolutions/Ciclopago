import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { BCryptService } from '../../common/services/bcrypt.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { User } from '@prisma/client';

/**
 * Servicio de autenticación
 * Maneja login, registro, tokens JWT y refresh tokens
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly bcryptService: BCryptService,
  ) {}

  /**
   * Registrar un nuevo usuario
   * @param registerDto Datos de registro
   * @returns Usuario creado y tokens
   */
  async register(registerDto: RegisterDto) {
    // Verificar si el email ya existe
    const existingUser = await this.prisma.user.findUnique({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    // Hashear password
    const hashedPassword = await this.bcryptService.hash(registerDto.password);

    // Crear usuario
    const user = await this.prisma.user.create({
      data: {
        ...registerDto,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        status: true,
        createdAt: true,
      },
    });

    // Crear configuración de seguridad por defecto
    await this.prisma.userSecuritySettings.create({
      data: {
        userId: user.id,
      },
    });

    // Generar tokens
    const tokens = await this.generateTokens(user);

    return {
      user,
      ...tokens,
    };
  }

  /**
   * Iniciar sesión
   * @param loginDto Datos de login
   * @returns Usuario y tokens
   */
  async login(loginDto: LoginDto) {
    // Buscar usuario por email
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
      include: {
        securitySettings: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verificar password
    const isPasswordValid = await this.bcryptService.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verificar estado del usuario
    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('User account is not active');
    }

    // Generar tokens
    const tokens = await this.generateTokens(user);

    // Guardar refresh token
    await this.saveRefreshToken(user.id, tokens.refreshToken);

    // Retornar usuario sin password
    const { password, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      ...tokens,
    };
  }

  /**
   * Refrescar tokens de acceso
   * @param refreshTokenDto Refresh token
   * @returns Nuevos tokens
   */
  async refreshToken(refreshTokenDto: RefreshTokenDto) {
    // Verificar refresh token en base de datos
    const session = await this.prisma.userSession.findUnique({
      where: { refreshToken: refreshTokenDto.refreshToken },
      include: { user: true },
    });

    if (!session || !session.isActive || session.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Verificar token JWT
    try {
      const payload = this.jwtService.verify(refreshTokenDto.refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      });

      if (payload.sub !== session.userId) {
        throw new UnauthorizedException('Token mismatch');
      }
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Generar nuevos tokens
    const tokens = await this.generateTokens(session.user);

    // Actualizar refresh token
    await this.updateRefreshToken(session.id, tokens.refreshToken);

    return tokens;
  }

  /**
   * Cerrar sesión
   * @param refreshToken Refresh token a invalidar
   */
  async logout(refreshToken: string) {
    await this.prisma.userSession.updateMany({
      where: { refreshToken },
      data: { isActive: false },
    });
  }

  /**
   * Obtener perfil del usuario actual
   * @param userId ID del usuario
   * @returns Datos del usuario
   */
  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        securitySettings: true,
        _count: {
          select: {
            bankAccounts: true,
            beneficiaries: true,
            recurringPayments: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Generar tokens JWT
   * @param user Usuario para generar tokens
   * @returns Access token y refresh token
   */
  private async generateTokens(user: User) {
    const payload = {
      sub: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    // Access token (corta duración)
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get<string>('JWT_EXPIRATION', '15m'),
    });

    // Refresh token (larga duración)
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRATION', '7d'),
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  /**
   * Guardar refresh token en base de datos
   * @param userId ID del usuario
   * @param refreshToken Refresh token
   */
  private async saveRefreshToken(userId: string, refreshToken: string) {
    const expiresAt = new Date();
    expiresAt.setDate(
      expiresAt.getDate() + 7, // 7 días de expiración
    );

    await this.prisma.userSession.create({
      data: {
        userId,
        refreshToken,
        expiresAt,
      },
    });
  }

  /**
   * Actualizar refresh token existente
   * @param sessionId ID de la sesión
   * @param refreshToken Nuevo refresh token
   */
  private async updateRefreshToken(sessionId: string, refreshToken: string) {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.prisma.userSession.update({
      where: { id: sessionId },
      data: {
        refreshToken,
        expiresAt,
        lastUsedAt: new Date(),
      },
    });
  }
}
