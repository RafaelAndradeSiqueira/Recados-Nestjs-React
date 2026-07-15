import { PartialType } from '@nestjs/swagger';
import { CreatePessoaDto } from './create-pessoa.dto';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class UpdatePessoaDto extends PartialType(CreatePessoaDto) {

    @IsNotEmpty()
    nome!: string;
}
