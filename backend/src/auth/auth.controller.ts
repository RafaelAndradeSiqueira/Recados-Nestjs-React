import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(200)
  @ApiOperation({ summary: 'Autenticar uma pessoa' }) // Descrição do endpoint
  @ApiResponse({ status: 200, description: 'Login realizado com sucesso.' }) // Resposta de sucesso
  @ApiResponse({ status: 401, description: 'Credenciais inválidas.' }) // Resposta de erro
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return await this.authService.login(loginDto);
  }

  @ApiOperation({ summary: 'Renovar o token de acesso' }) // Descrição do endpoint
  @ApiResponse({ status: 201, description: 'Token renovado com sucesso.' }) // Resposta de sucesso
  @ApiResponse({ status: 401, description: 'Refresh token inválido.' }) // Resposta de erro
  @Post('refresh-token')
  refreshTokens(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshTokens(refreshTokenDto);
  }

}
