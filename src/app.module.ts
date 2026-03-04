import { Module } from '@nestjs/common';

import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module'; // Bu satırı ekle
import { UsersModule } from './users/users.module'; // Bu satırı ekle

@Module({
  imports: [
    // isGlobal: true diyerek, her yerde tekrar import etmeden tüm projenin bu ayarları görmesini sağlarız.
    ConfigModule.forRoot({ isGlobal: true }),
   // 2. TypeOrmModule.forRootAsync: Veritabanı bağlantısının yapıldığı yer.
    // "Async" olması şu demek: Önce .env dosyasındaki ayarların okunmasını bekle, sonra bağlan.
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],// .env ayarlarını kullanabilmek için ConfigModule'ü içeri alıyoruz.
      inject: [ConfigService],// .env içindeki verilere (DB_HOST vb.) ulaşmak için bu servisi enjekte ediyoruz.
     // useFactory: Veritabanı ayarlarını dinamik olarak (fonksiyonla) oluşturduğumuz yer.
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: configService.get('NODE_ENV') === 'development', 
        logging: configService.get('NODE_ENV') === 'development',
      }),
    }),
    AuthModule,  // <--- BURAYA EKLE
    UsersModule, // <--- BURAYA EKLE
  ],
})
export class AppModule {}