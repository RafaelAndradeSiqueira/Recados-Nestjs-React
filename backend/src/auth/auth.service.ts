import { HttpCode, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login';
import { HashingService } from './hashing/hasing.service';
import { Repository } from 'typeorm';
import { Pessoa } from '../pessoas/entities/pessoa.entity';
import { InjectRepository } from '@nestjs/typeorm';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import jwtConfig from './config/jwt.config';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(Pessoa)
    private readonly pessoaRepository: Repository<Pessoa>,
    private readonly hashingService: HashingService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {

    const pessoa = await this.pessoaRepository.findOneBy({
      email: loginDto.email,
      active: true
    });

    if (!pessoa) {
      throw new UnauthorizedException('Pessoa não existe.');
    }

    const passwordIsValid = await this.hashingService.compare(
      loginDto.password,
      pessoa.passwordHash,
    );

    if (!passwordIsValid) {
      throw new UnauthorizedException('Senha inválida!');
    }

    return this.createToken(pessoa);

  }


  async refreshTokens(refreshTokenDto: RefreshTokenDto) {

    try {

      const{sub} = this.jwtService.verify(
          refreshTokenDto.refreshToken,
          this.jwtConfiguration
        )

      const user = await this.pessoaRepository.findOneBy({
        id: sub,
        active: true
      });

      if(!user){
        throw new UnauthorizedException('Usuário não encontrado!');
      }

      return this.createToken(user); 
      
    } catch (error) {
      throw new UnauthorizedException('Refresh token inválido!');
    }
  }

  private async createToken(pessoa: Pessoa) {

        const accessToken = await this.signJwtAsync<Partial<Pessoa>>(pessoa.id, this.jwtConfiguration.jwtTtl, {
          email: pessoa.email,
        });

        const refreshToken = await this.signJwtAsync<Partial<Pessoa>>(pessoa.id, this.jwtConfiguration.expiresIn);

        return { accessToken, refreshToken };
  }

  private async signJwtAsync<T>(sub: number ,expiresIn: number, payload?: T) {
    return await this.jwtService.signAsync(
      {
        sub: sub,
        ...payload,
      },
      {
        audience: this.jwtConfiguration.audience,
        issuer: this.jwtConfiguration.issuer,
        secret: this.jwtConfiguration.secret,
        expiresIn: expiresIn,
      }
    );
  }
}
