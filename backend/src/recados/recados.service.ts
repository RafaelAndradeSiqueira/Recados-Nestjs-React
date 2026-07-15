import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Recado } from './entities/recado.entity';
import { UpdateRecadoDto } from './dto/update-recado.dto';
import { CreateRecadoDto } from './dto/create-recado.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { PessoasService } from '../pessoas/pessoas.service';
import { PaginationDto } from '../common/dto/pagination.dto';
import { RecadoUtils } from './recado.utils';
import { TokenPayloadDto } from '../auth/dto/token-payload.dto';
import { ReponseRecadoDto } from './dto/response-recado.dto';

@Injectable()
export class RecadosService {
  constructor(
    @InjectRepository(Recado)
    private readonly recadoRepository: Repository<Recado>,
    private readonly pessoasService: PessoasService,
    private readonly recadoUtils: RecadoUtils
  ) {}

  async findAll(paginationDto?: PaginationDto) : Promise<ReponseRecadoDto[]> {
    const {limit = 10, offset = 0} = paginationDto ?? {};
    const recados = await this.recadoRepository.find({
      take: limit,
      skip: offset,
      relations: ['de', 'para'],
      select: {
        de: { id: true, nome: true } ,
        para: { id: true, nome: true },
      }
    });
    return recados.map(recado => ({
      ...recado,
      lido: recado.lido ?? false,
    }));
  }

  async findOne(id: number) : Promise<ReponseRecadoDto> {

    const recado = await this.recadoRepository.findOne({
      where: { id },
      relations: ['de', 'para'],
    });

    if (recado) return {
      ...recado,
      lido: recado.lido ?? false,
    };

    throw new NotFoundException('Recado não encontrado');
  }

  async create(createRecadoDto: CreateRecadoDto, tokenPayload: TokenPayloadDto) : Promise<ReponseRecadoDto> {
    const { para, ...rest } = createRecadoDto;

    const de = tokenPayload.sub;

    const pessoaDe = await this.pessoasService.findOne(de);
    const pessoaPara = await this.pessoasService.findOne(para);

    const recado = this.recadoRepository.create({
      ...rest,
      de: pessoaDe,
      para: pessoaPara,
      data: new Date(),
    });

    const recadoSalvo = await this.recadoRepository.save(recado);
    return { 
      lido: recadoSalvo.lido ?? false,
      ...recadoSalvo,
      de: {
        id: recadoSalvo.de.id,
        nome: recadoSalvo.de.nome,
      },
      para: {
        id: recadoSalvo.para.id,
        nome: recadoSalvo.para.nome,
      },
    };
  }

  async update(id: number, updateRecadoDto: UpdateRecadoDto, tokenPayload: TokenPayloadDto) : Promise<ReponseRecadoDto> {
      const recado = await this.findOne(id);

      recado.texto = updateRecadoDto?.texto ?? recado.texto;
      recado.lido = updateRecadoDto?.lido ?? recado.lido;

      if(tokenPayload.sub !== recado.de.id && tokenPayload.sub !== recado.para.id) {
        throw new ForbiddenException('Você não tem permissão para atualizar este recado.');
      }
      
      await this.recadoRepository.save(recado);

      return recado;
  }

  async delete(id: number, tokenPayload: TokenPayloadDto) : Promise<ReponseRecadoDto> {

    const recado = await this.findOne(id);

    if(tokenPayload.sub !== recado.de.id && tokenPayload.sub !== recado.para.id) {
      throw new ForbiddenException('Você não tem permissão para remover este recado.');
    }

    const result = await this.recadoRepository.delete(id);

    if (result.affected) return recado;

    throw new NotFoundException('Recado não encontrado');
  }
}