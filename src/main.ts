import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 启用全局异常过滤器
  app.useGlobalFilters(new HttpExceptionFilter());

  // 启用全局日志拦截器
  app.useGlobalInterceptors(new LoggingInterceptor());

  // 启用全局验证管道
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // 启用 CORS
  app.enableCors();

  // 配置 Swagger
  const config = new DocumentBuilder()
    .setTitle('NestJS MySQL API')
    .setDescription('基于 NestJS + TypeScript + MySQL 的 API 文档')
    .setVersion('1.0')
    .addTag('users', '用户管理')
    .addTag('articles', '文章管理')
    .addTag('comments', '评论管理')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.APP_PORT || 3000;
  await app.listen(port);
  console.log(`应用程序运行在: http://localhost:${port}`);
  console.log(`API 文档地址: http://localhost:${port}/api`);
}
bootstrap();
