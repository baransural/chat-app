import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtStrategy } from './jwt.strategy'; // Bunu ekledik!

@Module({
  imports: [
    UsersModule,
    PassportModule.register({ defaultStrategy: 'jwt' }), // Stratejiyi buraya tanıttık
    TypeOrmModule.forFeature([]), // BlacklistedToken buradan silindi
    JwtModule.register({
      global: true,
      secret: 'COK_GIZLI_ANAHTAR',// Token'ları imzalamak için kullanılan gizli şifre (Asla paylaşılmamalı!).
      signOptions: { expiresIn: '1h' },
    }),
  ],
 // 5. Providers: Bu modülün içinde kullanılacak "işçi" sınıflar. 
  // AuthService iş mantığını yürütür, JwtStrategy ise gelen token'ların doğruluğunu kontrol eder.
  providers: [AuthService, JwtStrategy], // JwtStrategy'yi buraya ekledik, hata çözülecek
 // 6. Controllers: Dış dünyadan gelen HTTP isteklerini (Login, Register vb.) karşılayan sınıf.
  controllers: [AuthController],
  // 7. Exports: Eğer başka bir modül (örneğin UsersModule) AuthService'i kullanmak isterse buna izin veriyoruz.
  exports: [AuthService],
})
export class AuthModule {}