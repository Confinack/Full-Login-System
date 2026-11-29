import "dotenv/config";
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

import { AppModule } from './app.module.js';
import { PrismaExceptionFilter } from "./common/filters/prisma-exception/prisma-exception.filter.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true
    })
  )

  const swagger_config = new DocumentBuilder()
    .setTitle("Full login system API")
    .setDescription("This is a complete authentication API featuring email verification via OTP code, password reset, JWT token generation, and OAuth2 support.")
    .setVersion("1.0")
    .addTag("Auth", "Authentication routes (registration [already includes OTP code verification], login, password reset).")
    .build();

  const document = SwaggerModule.createDocument(app, swagger_config);
  SwaggerModule.setup("docs", app, document);

  app.useGlobalFilters(new PrismaExceptionFilter());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
