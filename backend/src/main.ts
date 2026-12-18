import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { createRequire } from 'node:module';
import { AppModule } from './app.module.js';

const require = createRequire(import.meta.url);
const helmet = require('helmet') as typeof import('helmet').default;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet());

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
void bootstrap().catch((error: unknown) => {
  console.error('NestJS bootstrap failed:', error);
});
