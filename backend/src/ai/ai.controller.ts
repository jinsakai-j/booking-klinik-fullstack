import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { SaranBookingDto } from './dto/saran-booking.dto.js';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('saran-booking')
  buatSaranBooking(@Body() saranBookingDto: SaranBookingDto) {
    return this.aiService.buatSaranBooking(saranBookingDto.keluhan);
  }
}
