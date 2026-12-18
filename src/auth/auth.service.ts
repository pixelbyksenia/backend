import {
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  
  import { JwtService } from '@nestjs/jwt';
  import * as argon2 from 'argon2';
  
  import { UsersService } from '../users/users.service';
  import { LoginDto } from './dto/login.dto';
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly usersService: UsersService,
      private readonly jwtService: JwtService,
    ) {}
  
    async login(dto: LoginDto) {
      const user =
        await this.usersService.findByEmailWithPassword(dto.email);
  
      if (!user) {
        throw new UnauthorizedException(
          'Invalid email or password',
        );
      }
  
      const isPasswordValid = await argon2.verify(
        user.passwordHash,
        dto.password,
      );
  
      if (!isPasswordValid) {
        throw new UnauthorizedException(
          'Invalid email or password',
        );
      }
  
      const payload = {
        sub: user.id,
      };
  
      return {
        access_token: await this.jwtService.signAsync(payload),
      };
    }
  
    async getProfile(userId: string) {
      const user = await this.usersService.findById(userId);
  
      if (!user) {
        throw new UnauthorizedException();
      }
  
      return {
        id: user.id,
        username: user.username,
        email: user.email,
        bio: user.bio,
        avatarUrl: user.avatarUrl,
        createdAt: user.createdAt,
      };
    }
  }