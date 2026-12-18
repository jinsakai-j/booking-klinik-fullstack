import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import * as helmetModule from 'helmet';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmetModule.default());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Bisa isi beberapa origin, dipisah koma. Kosong -> pakai alamat lokal.
  const asalDiizinkan = (process.env.CORS_ORIGIN ?? 'http://localhost:5173')
    .split(',')
    .map((asal) => asal.trim())
    .filter(Boolean);

  app.enableCors({
    origin: asalDiizinkan,
  });

  // Render menyediakan PORT lewat env; lokal tetap pakai 3000.
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
