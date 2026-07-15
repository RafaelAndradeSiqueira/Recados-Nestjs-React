import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import jwtConfig from "../config/jwt.config";
import type { ConfigType } from "@nestjs/config";
import { REQUEST_TOKEN_PAYLOAD_KEY } from "../auth.constants";
import { request } from "express";
import { Pessoa } from "../../pessoas/entities/pessoa.entity";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class AuthTokenGuard implements CanActivate {
    constructor(
        @InjectRepository(Pessoa)
        private readonly pessoaRepository: Repository<Pessoa>,
        private readonly jwtService: JwtService,
        @Inject(jwtConfig.KEY)
        private readonly jwtConfiguration: ConfigType<typeof jwtConfig>
    ) {}


  async canActivate(context: ExecutionContext): Promise<boolean> {
    
    const request : Request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Acesso Negado: Token não fornecido.');
    }


    try{

        const payload = await this.jwtService.verifyAsync(token,this.jwtConfiguration);

        const pessoa = await this.pessoaRepository.findOneBy({
          id: payload.sub,
          active: true
        });

        if (!pessoa) {
          throw new UnauthorizedException('Acesso Negado: Usuário não encontrado.');
        }

        request[REQUEST_TOKEN_PAYLOAD_KEY] = payload;

    } catch (error: any) {
        throw new UnauthorizedException(error.message);
    }

    

    return true;
  }

  extractTokenFromHeader(request: Request): string | null {
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      return null;
    }
    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer') {
      return null;
    }

    return token;
  }
}