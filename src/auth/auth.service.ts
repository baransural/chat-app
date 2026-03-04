import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
// InjectRepository ve Repository artık gerekmiyor (eğer başka bir tabloya dokunmuyorsan)
import { User } from '../users/entities/user.entity'; 
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    // Dependency Injection: Kullanıcı bilgilerini veritabanından sorgulamak için UsersService'i içeri alır.
    private usersService: UsersService,
    // Dependency Injection: Giriş başarılıysa JWT (anahtar) üretmek için JwtService'i içeri alır.
    private jwtService: JwtService,
    
  ) {}

  async login(usernameParam: string, pass: string) {
    // 1. Kullanıcıyı bul
    const user: User | null = await this.usersService.findOneByUsername(usernameParam);

    // 2. Kullanıcı yoksa hata fırlat
    if (!user) {
      throw new UnauthorizedException('Kullanıcı adı veya şifre hatalı!');
    }

    // 3. Şifre kontrolü
    // 3. Şifre kontrolü: Kullanıcının girdiği "pass" ile veritabanındaki "hash'lenmiş" şifreyi bcrypt ile kıyaslar.
    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Kullanıcı adı veya şifre hatalı!');
    }

    // 4. Payload oluştur
    const payload = { 
      sub: String(user.id), 
      username: user.username 
    };
    
    // 5. Token üret ve dön
    // 5. Token üret ve dön: Hazırlanan payload'u imzalar (sign) ve string bir token olarak kullanıcıya verir.
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  // blacklistToken ve isTokenBlacklisted metotları tamamen silindi
}