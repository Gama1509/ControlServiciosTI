
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseUUIDPipe, Query, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ServiciosService } from './servicios.service';
import { CreateServicioDto } from './dto/create-servicio.dto';
import { UpdateServicioDto } from './dto/update-servicio.dto';
import { AssignTecnicoDto } from './dto/assign-tecnico.dto';
import { ChangeStatusDto } from './dto/change-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole, Usuario } from '../users/entities/user.entity';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { ArchivosService } from '../archivos/archivos.service';

@Controller('servicios')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ServiciosController {
  constructor(
    private readonly serviciosService: ServiciosService,
    private readonly archivosService: ArchivosService,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.EMPLEADO, UserRole.TECNICO)
  create(@Body() createServicioDto: CreateServicioDto, @GetUser() user: Usuario) {
    return this.serviciosService.create(createServicioDto, user);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.EMPLEADO, UserRole.TECNICO)
  findAll(@Query() query: any, @GetUser() user: Usuario) {
    return this.serviciosService.findAll(query, user);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.EMPLEADO, UserRole.TECNICO)
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.serviciosService.findOne(id);
  }

  @Patch(':id/assign')
  @Roles(UserRole.ADMIN)
  assign(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() assignTecnicoDto: AssignTecnicoDto,
    @GetUser() user: Usuario,
  ) {
    return this.serviciosService.assign(id, assignTecnicoDto, user);
  }

  @Patch(':id/status')
  @Roles(UserRole.ADMIN, UserRole.TECNICO)
  changeStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() changeStatusDto: ChangeStatusDto,
    @GetUser() user: Usuario,
  ) {
    return this.serviciosService.changeStatus(id, changeStatusDto, user);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN, UserRole.EMPLEADO)
  remove(@Param('id', ParseUUIDPipe) id: string, @GetUser() user: Usuario) {
    return this.serviciosService.remove(id, user);
  }

  @Post(':id/archivos')
  @UseInterceptors(FilesInterceptor('files', 10, {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        const randomName = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
        cb(null, `${randomName}${extname(file.originalname)}`);
      },
    }),
    fileFilter: (req, file, cb) => {
      if (!file.originalname.match(/\.(jpg|jpeg|png|pdf|docx)$/)) {
        return cb(new Error('Solo se permiten archivos de tipo jpg, jpeg, png, pdf, docx.'), false);
      }
      cb(null, true);
    },
    limits: { fileSize: 10 * 1024 * 1024 } // 10 MB
  }))
  uploadFiles(
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFiles() files: Array<Express.Multer.File>,
    @GetUser() user: Usuario,
  ) {
    return this.archivosService.uploadFiles(id, files, user);
  }
}
