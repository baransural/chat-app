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
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(registerDto.password, salt);

      // Buradaki isim: newUser
      const newUser = this.usersRepository.create({
        username: registerDto.username,
        email: registerDto.email,
        password: hashedPassword,
      });

      // Buradaki isim de newUser olmalı (userData hata verir)
      const savedUser = await this.usersRepository.save(newUser);
      
      const { password, ...result } = savedUser;

      return {
        message: "User created successfully",
      result: result
      };
    } catch (error) {
      console.error('--- REGISTER HATASI ---', error.message);
      throw new InternalServerErrorException('Kayıt işlemi başarısız: ' + error.message);{
      
      };
    }
  }

  async findOneByUsername(username: string): Promise<any> {
    return await this.usersRepository.findOne({ where: { username } } as any);
  }
}