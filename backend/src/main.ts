import { NestFactory } from '@nestjs/core'
import { ValidationPipe, Logger } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  const logger = new Logger('Bootstrap')

  // Global prefix — all routes start with /api
  app.setGlobalPrefix('api')

  // Global validation pipe — DTOs auto-validated
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              // Strip extra fields
      forbidNonWhitelisted: true,   // Throw error on extra fields
      transform: true,              // Auto-transform types
    }),
  )

  // CORS — frontend access
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    credentials: true,
  })

  // Swagger docs — available at /api/docs
  const swaggerConfig = new DocumentBuilder()
    .setTitle('uExel API')
    .setDescription('uExel Backend API Documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, swaggerConfig)
  SwaggerModule.setup('api/docs', app, document)

  const port = process.env.PORT ?? 8000
  await app.listen(port)
  logger.log(`Application running on http://localhost:${port}/api`)
  logger.log(`Swagger docs at http://localhost:${port}/api/docs`)
}

bootstrap()
