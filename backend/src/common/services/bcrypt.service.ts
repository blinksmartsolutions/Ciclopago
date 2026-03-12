import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

/**
 * Servicio para manejo de hashing con bcrypt
 * Proporciona métodos seguros para hashear y comparar passwords
 */
@Injectable()
export class BCryptService {
  private readonly saltRounds = 12;

  /**
   * Hashear un password usando bcrypt
   * @param password Password en texto plano
   * @returns Password hasheado
   */
  async hash(password: string): Promise<string> {
    return bcrypt.hash(password, this.saltRounds);
  }

  /**
   * Comparar un password en texto plano con un hash
   * @param password Password en texto plano
   * @param hash Password hasheado a comparar
   * @returns true si coinciden, false si no
   */
  async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
