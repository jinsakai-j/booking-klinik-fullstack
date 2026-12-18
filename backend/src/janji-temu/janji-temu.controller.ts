import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { AkunJwt } from '../auth/akun-jwt.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { JanjiTemuService } from './janji-temu.service.js';
import { CreateJanjiTemuDto } from './dto/create-janji-temu.dto.js';
import { UpdateJanjiTemuDto } from './dto/update-janji-temu.dto.js';
import { UbahStatusDto } from './dto/ubah-status.dto.js';

type Permintaan = Request & { user: AkunJwt };

@Controller('janji-temu')
@UseGuards(JwtAuthGuard)
export class JanjiTemuController {
  constructor(private readonly janjiTemuService: JanjiTemuService) {}

  @Post()
  create(@Body() createJanjiTemuDto: CreateJanjiTemuDto, @Req() req: Permintaan) {
    return this.janjiTemuService.create(createJanjiTemuDto, req.user);
  }

  @Get()
  findAll(@Req() req: Permintaan) {
    return this.janjiTemuService.findAll(req.user);
  }

  @Get('statistik')
  getStatistik(@Req() req: Permintaan) {
    return this.janjiTemuService.getStatistik(req.user);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: Permintaan) {
    return this.janjiTemuService.findOne(+id, req.user);
  }

  @Patch(':id/status')
  @Roles('staf')
  @UseGuards(RolesGuard)
  ubahStatus(@Param('id') id: string, @Body() dto: UbahStatusDto) {
    return this.janjiTemuService.ubahStatus(+id, dto.status);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateJanjiTemuDto: UpdateJanjiTemuDto,
    @Req() req: Permintaan,
  ) {
    return this.janjiTemuService.update(+id, updateJanjiTemuDto, req.user);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: Permintaan) {
    return this.janjiTemuService.remove(+id, req.user);
  }
}
