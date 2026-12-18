import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const emailSudahDipakai = await this.prisma.user.findUnique({
      where: { email: registerDto.email },
    });

    if (emailSudahDipakai) {
      throw new ConflictException('Email tersebut sudah terdaftar');
    }

    const passwordHash = await bcrypt.hash(registerDto.password, 10);

    const userBaru = await this.prisma.user.create({
      data: {
        email: registerDto.email,
        nama: registerDto.nama,
        password: passwordHash,
        // Role tidak boleh diambil dari body register, biar user nggak bisa daftar jadi staf.
        role: 'pasien',
      },
      select: {
        id: true,
        email: true,
        nama: true,
        role: true,
        createdAt: true,
      },
    });

    return userBaru;
  }

  async login(loginDto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
    });

    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
      throw new UnauthorizedException('Email atau password salah');
    }

    const accessToken = await this.jwt.signAsync({
      sub: user.id,
      email: user.email,
      nama: user.nama,
      role: user.role,
    });

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        nama: user.nama,
        role: user.role,
      },
    };
  }
}
