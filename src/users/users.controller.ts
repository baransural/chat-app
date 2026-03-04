import { Controller, Get, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Buraya ileride tüm kullanıcıları listeleme vb. ekleyebilirsin
  @Get()
  @UseGuards(JwtAuthGuard)
  findAll() {
    return { message: "Kullanıcılar listelenecek" };
  }
}