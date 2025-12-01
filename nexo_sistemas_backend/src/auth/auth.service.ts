
import { Injectable, UnauthorizedException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { RefreshToken } from './entities/refresh-token.entity';
import { Usuario, UserRole } from '../users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepository: Repository<RefreshToken>,
  ) {}

  async validateUser(correo: string, contrasena: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(correo);
    if (user && await bcrypt.compare(contrasena, user.contrasena)) {
      const { contrasena, ...result } = user;
      return result;
    }
    return null;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.correo, loginDto.contrasena);
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }
    return this.generateTokens(user);
  }

  async register(createUserDto: CreateUserDto, requestingUser: Usuario) {
    if (requestingUser.rol !== UserRole.ADMIN) {
      throw new ForbiddenException('Solo los administradores pueden registrar nuevos usuarios.');
    }
    return this.usersService.create(createUserDto);
  }

  async refreshToken(token: string) {
    const refreshToken = await this.refreshTokenRepository.findOne({
      where: { token, isRevoked: false },
      relations: ['usuario'],
    });

    if (!refreshToken || refreshToken.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token inválido o expirado.');
    }

    await this.refreshTokenRepository.update(refreshToken.id, { isRevoked: true });

    const user = refreshToken.usuario;
    return this.generateTokens(user);
  }

  async logout(token: string) {
    const refreshToken = await this.refreshTokenRepository.findOneBy({ token });
    if (refreshToken) {
      await this.refreshTokenRepository.update(refreshToken.id, { isRevoked: true });
    }
    return { message: 'Sesión cerrada exitosamente.' };
  }

  private async generateTokens(user: any) {
    const payload = { sub: user.id_usuario, rol: user.rol, correo: user.correo };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = await this.createRefreshToken(user);

    return {
      accessToken,
      refreshToken: refreshToken.token,
    };
  }

  private async createRefreshToken(user: any): Promise<RefreshToken> {
    const refreshToken = this.refreshTokenRepository.create({
      id_usuario: user.id_usuario,
      token: uuidv4(),
      expiresAt: new Date(Date.now() + this.ms(this.configService.get('JWT_REFRESH_EXPIRATION'))),
    });

    return this.refreshTokenRepository.save(refreshToken);
  }

  private ms(value: string): number {
    const unit = value.slice(-1);
    const amount = parseInt(value.slice(0, -1), 10);

    switch (unit) {
      case 's': return amount * 1000;
      case 'm': return amount * 60 * 1000;
      case 'h': return amount * 60 * 60 * 1000;
      case 'd': return amount * 24 * 60 * 60 * 1000;
      default: return Number(value);
    }
  }
}
