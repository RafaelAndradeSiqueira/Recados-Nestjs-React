import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { PessoasService } from './pessoas.service';
import { Pessoa } from './entities/pessoa.entity';
import { CreatePessoaDto } from './dto/create-pessoa.dto';
import { UpdatePessoaDto } from './dto/update-pessoa.dto';
import { AuthTokenGuard } from '../auth/guards/auth-token.guard';
import { TokenPayloadParam } from '../auth/params/token-payload.param.';
import { TokenPayloadDto } from '../auth/dto/token-payload.dto';

@Controller('pessoas')
export class PessoasController {
  constructor(private readonly pessoasService: PessoasService) {}

  @ApiOperation({ summary: 'Cadastrar uma nova pessoa' }) 
  @ApiResponse({ status: 201, description: 'Pessoa criada com sucesso.', type: Pessoa })
  @ApiResponse({ status: 409, description: 'Email já cadastrado.' }) 
  @Post()
  create(@Body() createPessoaDto: CreatePessoaDto) {
    return this.pessoasService.create(createPessoaDto);
  }

  @UseGuards(AuthTokenGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar todas as pessoas' })
  @ApiResponse({ status: 200, description: 'Lista de pessoas retornada com sucesso.', type: [Pessoa] }) // Resposta de sucesso
  @ApiResponse({ status: 401, description: 'Não autorizado.' })
  @Get()
  findAll() {
    return this.pessoasService.findAll();
  }

  @UseGuards(AuthTokenGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Buscar uma pessoa pelo ID' }) 
  @ApiParam({ name: 'id', description: 'ID da pessoa', example: 1 }) 
  @ApiResponse({ status: 200, description: 'Pessoa encontrada com sucesso.', type: Pessoa }) 
  @ApiResponse({ status: 404, description: 'Pessoa não encontrada.' }) 
  @ApiResponse({ status: 401, description: 'Não autorizado.' }) 
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pessoasService.findOne(+id);
  }

  @UseGuards(AuthTokenGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar uma pessoa' }) 
  @ApiParam({ name: 'id', description: 'ID da pessoa', example: 1 }) 
  @ApiResponse({ status: 200, description: 'Pessoa atualizada com sucesso.', type: Pessoa }) 
  @ApiResponse({ status: 403, description: 'Você não tem permissão para atualizar esta pessoa.' }) 
  @ApiResponse({ status: 404, description: 'Pessoa não encontrada.' }) 
  @ApiResponse({ status: 401, description: 'Não autorizado.' }) 
  @Put(':id')
  update(@Param('id') id: string, @Body() updatePessoaDto: UpdatePessoaDto, @TokenPayloadParam() tokenPayload: TokenPayloadDto) {
    return this.pessoasService.update(+id, updatePessoaDto, tokenPayload);
  }

  @UseGuards(AuthTokenGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Excluir uma pessoa' }) 
  @ApiParam({ name: 'id', description: 'ID da pessoa', example: 1 })
  @ApiResponse({ status: 200, description: 'Pessoa excluída com sucesso.' })
  @ApiResponse({ status: 403, description: 'Você não tem permissão para remover esta pessoa.' }) 
  @ApiResponse({ status: 404, description: 'Pessoa não encontrada.' })
  @ApiResponse({ status: 401, description: 'Não autorizado.' }) 
  @Delete(':id')
  remove(@Param('id') id: string, @TokenPayloadParam() tokenPayload: TokenPayloadDto) {
    return this.pessoasService.remove(+id, tokenPayload);
  }
}
