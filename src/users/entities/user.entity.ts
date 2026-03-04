import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  username: string; // Giriş için kullanılacak



  @Column()
  email: string;

  @Column()
  password: string; // Hash'li şifre
}