import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity'; 
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(usernameParam: string, pass: string) {
    // 1. Kullanıcıyı bul
    const user: User | null = await this.usersService.findOneByUsername(usernameParam);

    // 2. Kullanıcı kontrolü
    if (!user) {
      throw new UnauthorizedException('Kullanıcı adı veya şifre hatalı!');
    }

    // 3. Şifre kontrolü
    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Kullanıcı adı veya şifre hatalı!');
    }

    // 4. Payload oluştur
    const payload = { 
      sub: String(user.id), 
      username: user.username 
    };
    
    // 5. Token üret
    const token = await this.jwtService.signAsync(payload);

    // 6. INTERCEPTOR İLE UYUMLU DÖNÜŞ
    // Bu yapı Interceptor'a girecek ve data.result -> data olacak.
    return {
      message: 'Login successful',
      result: {
        token: token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email, // Eklemek istersen burada dursun
        },
      },
    };
  }
}