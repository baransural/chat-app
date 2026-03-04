import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { TransformInterceptor } from './transform.interceptor';

async function bootstrap() {// 1. FABRİKA ÇALIŞIYOR: NestFactory, senin ana santralin olan AppModule'ü alır
  // ve bütün uygulamayı hafızaya yükleyerek bir "app" objesi oluşturur.
  const app = await NestFactory.create(AppModule);
  
  // DTO'ların çalışması için bu şart!
  // 2. GÜVENLİK VE DOĞRULAMA (Kritik!): 
  // app.useGlobalPipes(new ValidationPipe()) satırı, kapıdaki dedektiftir.
  // Kullanıcıdan gelen DTO'ları (Kayıt/Giriş verilerini) otomatik kontrol eder.
  // Eğer kullanıcı şifreyi boş gönderirse veya email formatı yanlışsa, 
  // kodun içine girmeden "Hatalı veri!" diyerek isteği reddeder.
  app.useGlobalPipes(new ValidationPipe()); 
  app.useGlobalInterceptors(new TransformInterceptor());

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Uygulama ${port} portunda ayaklandı!`);
}
bootstrap();