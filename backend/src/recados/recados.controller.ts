import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
  HttpCode,
  HttpStatus,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { RecadosService } from './recados.service';
import { Recado } from './entities/recado.entity';
import { CreateRecadoDto } from './dto/create-recado.dto';
import { UpdateRecadoDto } from './dto/update-recado.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { AuthTokenGuard } from '../auth/guards/auth-token.guard';
import { TokenPayloadParam } from '../auth/params/token-payload.param.';
import { TokenPayloadDto } from '../auth/dto/token-payload.dto';
import { ReponseRecadoDto } from './dto/response-recado.dto';

@ApiBearerAuth()
@Controller('recados')
export class RecadosController {
  constructor(private readonly recadosService: RecadosService) {}

  @UseGuards(AuthTokenGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Obter todos os recados com paginação' })
  @ApiQuery({
    name: 'offset',
    required: false,
    example: 1,
    description: 'Itens a pular',
  }) 
  @ApiQuery({
    name: 'limit',
    required: false,
    example: 10,
    description: 'Limite de itens por página',
  }) 
  @ApiResponse({ status: HttpStatus.OK, description: 'Recados retornados com sucesso.', type: [Recado] }) 
  @ApiResponse({ status: 401, description: 'Não autorizado.' }) 
  @Get()
  findAll(@Query() PaginationDto: PaginationDto) {
    return this.recadosService.findAll(PaginationDto);
  }

  @UseGuards(AuthTokenGuard)
  @ApiOperation({ summary: 'Buscar um recado pelo ID' }) 
  @ApiParam({ name: 'id', description: 'ID do recado', example: 1 }) 
  @ApiResponse({ status: 200, description: 'Recado encontrado com sucesso.', type: Recado }) 
  @ApiResponse({ status: 404, description: 'Recado não encontrado.' })
  @ApiResponse({ status: 401, description: 'Não autorizado.' }) 
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.recadosService.findOne(id);
  }

  @UseGuards(AuthTokenGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar um novo recado' }) 
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Recado criado com sucesso.', type: ReponseRecadoDto }) 
  @ApiResponse({ status: 401, description: 'Não autorizado.' })
  create(@Body() createRecadoDto: CreateRecadoDto, @TokenPayloadParam() tokenPayload: TokenPayloadDto) {
    return this.recadosService.create(createRecadoDto, tokenPayload);
  }

  @UseGuards(AuthTokenGuard)
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Atualizar um recado' }) 
  @ApiParam({ name: 'id', description: 'ID do recado', example: 1 }) 
  @ApiResponse({ status: HttpStatus.OK, description: 'Recado atualizado com sucesso.', type: Recado }) 
  @ApiResponse({ status: 403, description: 'Você não tem permissão para atualizar este recado.' }) 
  @ApiResponse({ status: 404, description: 'Recado não encontrado.' }) 
  @ApiResponse({ status: 401, description: 'Não autorizado.' }) 
  update(
    @Param('id') id: number,
    @Body() updateRecadoDto: UpdateRecadoDto,
    @TokenPayloadParam() tokenPayload: TokenPayloadDto,
  ) {
    return this.recadosService.update(id, updateRecadoDto, tokenPayload);
  }

  @UseGuards(AuthTokenGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Excluir um recado' }) 
  @ApiParam({ name: 'id', description: 'ID do recado', example: 1 })
  @ApiResponse({ status: 200, description: 'Recado excluído com sucesso.' }) 
  @ApiResponse({ status: 403, description: 'Você não tem permissão para remover este recado.' }) 
  @ApiResponse({ status: 404, description: 'Recado não encontrado.' }) 
  @ApiResponse({ status: 401, description: 'Não autorizado.' }) 
  delete(@Param('id') id: number, @TokenPayloadParam() tokenPayload: TokenPayloadDto) {
    return this.recadosService.delete(id, tokenPayload);
  }
}
