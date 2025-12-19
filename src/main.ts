import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
  .setTitle('Packative Job Interview')
  .setDescription('The API description')
  .setVersion('1.0')
  .build();
  app.enableCors();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);
  
  console.log(`Listening port ${process.env.PORT ?? 3000}!`)
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
