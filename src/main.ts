import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Raw body ONLY for Stripe webhook
  app.use('/stripe/webhook',bodyParser.raw({ type: 'application/json' }));

  await app.listen(3000);
}
bootstrap();
