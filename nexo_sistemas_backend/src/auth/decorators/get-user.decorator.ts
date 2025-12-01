
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Usuario } from '../../users/entities/user.entity';

export const GetUser = createParamDecorator(
  (_data, ctx: ExecutionContext): Usuario => {
    const req = ctx.switchToHttp().getRequest();
    return req.user;
  },
);
