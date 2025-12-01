
import { Controller, Get, Param, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { HistorialService } from './historial.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('servicios/:id/historial')
@UseGuards(JwtAuthGuard, RolesGuard)
export class HistorialController {
  constructor(private readonly historialService: HistorialService) {}

  @Get()
  @Roles(UserRole.ADMIN, UserRole.TECNICO, UserRole.EMPLEADO)
  findByServicio(@Param('id', ParseUUIDPipe) id: string) {
    return this.historialService.findByServicio(id);
  }
}
