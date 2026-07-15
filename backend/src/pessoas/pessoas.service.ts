import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePessoaDto } from './dto/create-pessoa.dto';
import { UpdatePessoaDto } from './dto/update-pessoa.dto';
import { Pessoa } from './entities/pessoa.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HashingService } from '../auth/hashing/hasing.service';
import { TokenPayloadDto } from '../auth/dto/token-payload.dto';

@Injectable()
export class PessoasService {
  constructor(
    @InjectRepository(Pessoa)
    private readonly pessoaRepository: Repository<Pessoa>,
    private readonly hashingService: HashingService,
  ) {}
  
  async create(createPessoaDto: CreatePessoaDto) {

    try{
      const pessoaData = {
        nome: createPessoaDto.nome,
        email: createPessoaDto.email,
        passwordHash: await this.hashingService.hash(createPessoaDto.password),
      }

      const pessoa = this.pessoaRepository.create(pessoaData);
      await this.pessoaRepository.save(pessoa);
      return pessoa;
    } catch (error: any) {
        if  (error.code === '23505') { 
            throw new ConflictException('Email já existe');
        }
        throw error;
    }
  }

  async findAll() {
    const pessoas = await this.pessoaRepository.find({
      select: ['id', 'nome', 'email', 'createdAt', 'updatedAt'],
    });
    return pessoas;
  }

  async findOne(id: number) {
    const pessoa = await this.pessoaRepository.findOne({
      where: { id },
      select: ['id', 'nome', 'email', 'createdAt', 'updatedAt'],
    });
    if (!pessoa) {
      throw new NotFoundException(`Pessoa com id ${id} não encontrada.`);
    }
    return pessoa;
  }

  async update(id: number, updatePessoaDto: UpdatePessoaDto, tokenPayload: TokenPayloadDto) {
    if (updatePessoaDto.password) {
      const passwordHash = await this.hashingService.hash(updatePessoaDto.password);
      updatePessoaDto.password = passwordHash;
    }
    const dadosPessoa = {
      nome: updatePessoaDto.nome,
      passwordHash: updatePessoaDto.password,
    }

    const pessoa = await this.pessoaRepository.preload({
      id,
      ...dadosPessoa,
    });

    if (!pessoa) {
      throw new NotFoundException(`Pessoa com id ${id} não encontrada.`);
    }

    if(tokenPayload.sub !== pessoa.id){
      throw new ForbiddenException('Você não tem permissão para atualizar esta pessoa.');
    }
    
    await this.pessoaRepository.save(pessoa);
    return pessoa;
  }

  async remove(id: number, tokenPayload: TokenPayloadDto) {
    const pessoa = await this.pessoaRepository.findOne({ where: { id } });
    if (!pessoa) {
      throw new NotFoundException(`Pessoa com id ${id} não encontrada.`);
    }

    if(tokenPayload.sub !== pessoa.id){
      throw new ForbiddenException('Você não tem permissão para remover esta pessoa.');
    }

    await this.pessoaRepository.remove(pessoa);
    return `Pessoa com id ${id} removida com sucesso.`;
  }
}
