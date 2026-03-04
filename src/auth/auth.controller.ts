import { Controller, Post, Get, Body, UseGuards, Req, UnauthorizedException } from '@nestjs/common';
// Controller → Bu sınıfın bir HTTP controller olduğunu belirtir
// Post / Get → HTTP method decorator'ları
// Body → Request body'den veri almak için
// UseGuards → Route'u korumak için (auth kontrolü)
// Req → Request objesine erişmek için
// UnauthorizedException → 401 hatası fırlatmak için
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  /**
   * KAYIT OLMA
   */
  @Post('register')
  async register(@Body() registerDto: RegisterDto) { // @Body() → request body'deki veriyi alır
    // registerDto: RegisterDto → ValidationPipe burada devreye girer
    // Gelen veri önce DTO kurallarına göre kontrol edilir

    return await this.usersService.create(registerDto);  // Kullanıcı oluşturma işlemini UsersService'e devreder
  }

  /**
   * GİRİŞ YAPMA
   */
  @Post('login')
  async login(@Body() body: any) {
    const username = body.username;
    const password = body.password;

    if (!username || !password) {
      throw new UnauthorizedException('Kullanıcı adı ve şifre boş bırakılamaz!');
    }

    return this.authService.login(username, password);
  }

  /**
   * KENDİ PROFİLİNİ GÖRME
   */
  @Get('me')
  @UseGuards(JwtAuthGuard)
   // Bu route korunuyor
  // Request header'da geçerli JWT yoksa buraya asla girilemez
  getProfile(@Req() req) {
    return req.user;
      // JwtAuthGuard token'ı doğrular
    // Doğruysa payload'ı req.user içine koyar
  }

  /**
   * ÇIKIŞ YAPMA
   * Blacklist kalktığı için bu metot artık sadece başarılı bir yanıt döner.
   * Client (Frontend) bu yanıtı aldığında kendi tarafındaki token'ı siler.
   */
  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout() {
    return { message: 'Başarıyla çıkış yapıldı' };
  }
}