import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { JanjiTemuService } from './janji-temu.service.js';
import { JanjiTemuController } from './janji-temu.controller.js';

@Module({
  imports: [AuthModule],
  controllers: [JanjiTemuController],
  providers: [JanjiTemuService],
})
export class JanjiTemuModule {}
