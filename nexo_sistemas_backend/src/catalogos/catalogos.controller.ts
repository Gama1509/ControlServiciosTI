
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseUUIDPipe, ParseEnumPipe } from '@nestjs/common';
import { CatalogosService } from './catalogos.service';
import { CreateCatalogoDto } from './dto/create-catalogo.dto';
import { UpdateCatalogoDto } from './dto/update-catalogo.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

enum TipoCatalogo {
    CATEGORIAS = 'categorias',
    TIPOS_SERVICIO = 'tipos-servicio',
    ESTADOS = 'estados',
    PRIORIDADES = 'prioridades',
}

@Controller('catalogos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CatalogosController {
  constructor(private readonly catalogosService: CatalogosService) {}

  @Post(':tipo')
  @Roles(UserRole.ADMIN)
  create(
    @Param('tipo', new ParseEnumPipe(TipoCatalogo)) tipo: string,
    @Body() createCatalogoDto: CreateCatalogoDto,
  ) {
    return this.catalogosService.create(tipo, createCatalogoDto);
  }

  @Get(':tipo')
  @Roles(UserRole.ADMIN, UserRole.TECNICO, UserRole.EMPLEADO)
  findAll(@Param('tipo', new ParseEnumPipe(TipoCatalogo)) tipo: string) {
    return this.catalogosService.findAll(tipo);
  }

  @Get(':tipo/:id')
  @Roles(UserRole.ADMIN)
  findOne(
    @Param('tipo', new ParseEnumPipe(TipoCatalogo)) tipo: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.catalogosService.findOne(tipo, id);
  }

  @Patch(':tipo/:id')
  @Roles(UserRole.ADMIN)
  update(
    @Param('tipo', new ParseEnumPipe(TipoCatalogo)) tipo: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateCatalogoDto: UpdateCatalogoDto,
  ) {
    return this.catalogosService.update(tipo, id, updateCatalogoDto);
  }

  @Delete(':tipo/:id')
  @Roles(UserRole.ADMIN)
  remove(
    @Param('tipo', new ParseEnumPipe(TipoCatalogo)) tipo: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.catalogosService.remove(tipo, id);
  }
}
