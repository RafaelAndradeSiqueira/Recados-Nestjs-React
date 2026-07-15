import { IsNotEmpty, IsPositive, IsString } from 'class-validator';

export class CreateRecadoDto {
  @IsString({
    message: 'O campo "texto" deve ser uma string.',
  })
  @IsNotEmpty({
    message: 'O campo "texto" é obrigatório.',
  })
  readonly texto!: string;

  @IsPositive()
  readonly para!: number;
}