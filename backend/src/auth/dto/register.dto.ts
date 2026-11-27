import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Email harus berformat email yang valid' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  @Length(3, 100, { message: 'Nama minimal 3 karakter' })
  nama: string;

  @IsString()
  @Length(8, 72, { message: 'Password minimal 8 karakter' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, {
    message: 'Password harus berisi huruf dan angka',
  })
  password: string;
}
