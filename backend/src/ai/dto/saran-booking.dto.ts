import { IsString, MaxLength, MinLength } from 'class-validator';

export class SaranBookingDto {
  @IsString()
  @MinLength(5, { message: 'Keluhan minimal 5 karakter' })
  @MaxLength(500, { message: 'Keluhan maksimal 500 karakter' })
  keluhan: string;
}
