import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  /*
  app.enableCors({
    origin: 'http://localhost:5500', // permite só o seu frontend
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // se você precisar enviar cookies/autenticação
  });
  */

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
