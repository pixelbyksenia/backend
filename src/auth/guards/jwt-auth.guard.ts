import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  
  import { JwtService } from '@nestjs/jwt';
  import type { Request } from 'express';
  import { UsersService } from '../../users/users.service';
  
  export interface AuthenticatedRequest extends Request {
    user: {
      sub: string;
    };
  }
  
  @Injectable()
  export class JwtAuthGuard implements CanActivate {
    constructor(
      private readonly jwtService: JwtService,
      private readonly usersService: UsersService,
    ) {}
  
    async canActivate(
      context: ExecutionContext,
    ): Promise<boolean> {
      const request = context
        .switchToHttp()
        .getRequest<AuthenticatedRequest>();
  
      const [type, token] =
        request.headers.authorization?.split(' ') ?? [];
  
      if (type !== 'Bearer' || !token) {
        throw new UnauthorizedException();
      }
  
      try {
        const payload = await this.jwtService.verifyAsync<{
          sub: string;
        }>(token, {
          algorithms: ['HS256'],
        });
  
        if (typeof payload.sub !== 'string') {
          throw new UnauthorizedException();
        }
  
        const user = await this.usersService.findById(payload.sub);
        if (!user) {
          throw new UnauthorizedException();
        }
  
        request.user = {
          sub: user.id,
        };
  
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}