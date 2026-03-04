import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(registerDto: any): Promise<any> {
    try {
      // 1. Şifreyi Hashle
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(registerDto.password, salt);

      // 2. Hata veren .create() yerine doğrudan obje oluşturuyoruz
      const userData = {
        username: registerDto.username,
        email: registerDto.email,
        password: hashedPassword,
        
      };

      // 3. .save() içine doğrudan objeyi atıyoruz (create kullanmadan)
      const savedUser = await this.usersRepository.save(userData as any);
      
      // 4. Şifreyi objeden ayıkla ve sonucu dön
      const { password, ...result } = savedUser as any;
      return result;

    } catch (error) {
      console.error('--- REGISTER HATASI ---', error.message);
      throw new InternalServerErrorException('Kayıt başarısız: ' + error.message);
    }
  }

  async findOneByUsername(username: string): Promise<any> {
    return await this.usersRepository.findOne({ where: { username } } as any);
  }
}