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
      secret: 'COK_GIZLI_ANAHTAR',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [AuthService, JwtStrategy], // JwtStrategy'yi buraya ekledik, hata çözülecek
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}