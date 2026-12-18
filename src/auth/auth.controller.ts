import {
    Body,
    Controller,
    Post,
    Get,
    HttpCode,
    HttpStatus,
    UseGuards,
    Req,
  } from '@nestjs/common';
  
  import { AuthService } from './auth.service';
  import { LoginDto } from './dto/login.dto';
  import { JwtAuthGuard } from './guards/jwt-auth.guard';
  
  import type {
    AuthenticatedRequest,
  } from './guards/jwt-auth.guard';
  
  @Controller('auth')
  export class AuthController {
    constructor(
      private readonly authService: AuthService,
    ) {}
  
    @Post('login')
    @HttpCode(HttpStatus.OK)
    login(@Body() dto: LoginDto) {
      return this.authService.login(dto);
    }
  
    @UseGuards(JwtAuthGuard)
    @Get('profile')
    getProfile(@Req() request: AuthenticatedRequest) {
      return this.authService.getProfile(request.user.sub);
    }
  }