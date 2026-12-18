import { IsIn } from 'class-validator';
import type { StatusJanji } from '../entities/janji-temu.entity.js';

export class UbahStatusDto {
  @IsIn(['Menunggu', 'Konfirmasi'], {
    message: 'Status harus Menunggu atau Konfirmasi',
  })
  status: StatusJanji;
}
