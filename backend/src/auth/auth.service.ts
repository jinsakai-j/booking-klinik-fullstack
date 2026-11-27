import { ConflictException, Injectable } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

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
      },
      select: {
        id: true,
        email: true,
        nama: true,
        createdAt: true,
      },
    });

    return userBaru;
  }
}
