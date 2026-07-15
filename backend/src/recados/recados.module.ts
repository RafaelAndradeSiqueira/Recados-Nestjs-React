import { forwardRef, MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { RecadosController } from './recados.controller';
import { RecadosService } from './recados.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recado } from './entities/recado.entity';
import { PessoasModule } from '../pessoas/pessoas.module';
import { SimpleMiddleware } from '../common/middlewares/simple.middleware';
import { RecadoUtils } from './recado.utils';

@Module({
  imports: [
    TypeOrmModule.forFeature([Recado]), 
    forwardRef(() => PessoasModule)
  ],
  controllers: [RecadosController],
  providers: [RecadosService, RecadoUtils],
  exports: [RecadosService, RecadoUtils],
})
export class RecadosModule {}
