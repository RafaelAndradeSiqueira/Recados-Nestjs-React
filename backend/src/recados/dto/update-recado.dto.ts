import { PartialType } from '@nestjs/swagger';
import { CreateRecadoDto } from './create-recado.dto';
import { IsBoolean, IsDateString, IsOptional } from 'class-validator';

export class UpdateRecadoDto extends PartialType(CreateRecadoDto) {
  @IsOptional()
  @IsBoolean({
    message: 'O campo "lido" deve ser booleano.',
  })
  readonly lido?: boolean;

  @IsOptional()
  @IsDateString(
    {},
    {
      message: 'O campo "data" deve ser uma data ISO válida.',
    },
  )
  readonly data?: string;
}
