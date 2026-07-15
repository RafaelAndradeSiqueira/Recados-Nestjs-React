import { IsEmail, IsNotEmpty, MinLength} from "class-validator";

export class CreatePessoaDto {
    @IsEmail()
    @IsNotEmpty({message: 'O campo "email" é obrigatório.'})
    email!: string;

    @IsNotEmpty({message: 'O campo "password" é obrigatório.'})
    @MinLength(6, {message: 'A senha deve conter no mínimo 6 caracteres.'})
    password!: string;
    
    @IsNotEmpty({message: 'O campo "nome" é obrigatório.'})
    @MinLength(6, {message: 'O nome deve conter no mínimo 2 caracteres.'})
    nome!: string;
}
