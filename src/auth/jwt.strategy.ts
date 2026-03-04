import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from './auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
  // super(): Üst sınıfa (PassportStrategy) ayarları göndeririz
    super({
     // 1. Token Nerede?: İstek içindeki (Request) "Authorization: Bearer <token>" kısmına bak der.
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
     // 2. Süresi Bitmiş mi?: Eğer token'ın süresi dolmuşsa (hani 1 saat demiştik), 
      // direkt reddet (false).
      ignoreExpiration: false,
      // 3. Mühür Kontrolü: Token üretilirken kullanılan gizli anahtar. 
      // Bu anahtar tutmazsa "Bu token'ı biz üretmedik, sahte!" der.
      secretOrKey: 'COK_GIZLI_ANAHTAR', // keep in sync with module config or move to env
    });
  }
/**
   * validate: Pasaportun (token) mührü sağlamsa burası çalışır.
   * "payload" parametresi, token'ın içindeki şifresi çözülmüş veridir (id, username).
   */
  // payload is the decoded token body
  async validate(payload: any) {
    // Burası çok önemli! Buradan ne dönersen (return), 
    // o bilgi Controller'daki @Req() içindeki "user" objesine dönüşür.
    
    // { userId: 5, username: 'ahmet' } gibi bir obje döner:
    return { userId: payload.sub, username: payload.username };
  }
}
