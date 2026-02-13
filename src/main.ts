import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Elimina datos extra que no estén en el DTO
    forbidNonWhitelisted: true, // Tira error si mandan datos basura
  }));


  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
