import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AkunJwt } from './akun-jwt.js';
import { KUNCI_ROLE } from './roles.decorator.js';

// Harus dipasang SETELAH JwtAuthGuard, karena guard ini baca req.user.
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<string[]>(KUNCI_ROLE, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!roles?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{ user?: AkunJwt }>();

    if (!request.user || !roles.includes(request.user.role)) {
      throw new ForbiddenException('Aksi ini hanya untuk akun staf klinik');
    }

    return true;
  }
}
