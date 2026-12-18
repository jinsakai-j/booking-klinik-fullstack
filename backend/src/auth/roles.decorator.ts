import { SetMetadata } from '@nestjs/common';

export const KUNCI_ROLE = 'role_yang_diizinkan';

// Pakaibareng RolesGuard: @Roles('staf') cuma boleh diakses akun staf.
export const Roles = (...roles: string[]) => SetMetadata(KUNCI_ROLE, roles);
