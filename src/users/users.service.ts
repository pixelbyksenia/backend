import {
    Injectable,
    ConflictException,
  } from '@nestjs/common';
  
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository, QueryFailedError } from 'typeorm';
  import * as argon2 from 'argon2';
  
  import { UserEntity } from './user.entity';
  import { RegisterUserDto } from './dto/register-user.dto';
  
  @Injectable()
  export class UsersService {
    constructor(
      @InjectRepository(UserEntity)
      private readonly usersRepository: Repository<UserEntity>,
    ) {}
  
    async register(dto: RegisterUserDto) {
      const username = dto.username.toLowerCase();
      const email = dto.email.toLowerCase();
  
      const existingUser = await this.usersRepository.findOne({
        where: [
          { email },
          { username },
        ],
      });
  
      if (existingUser) {
        throw new ConflictException(
          'Email or username already exists',
        );
      }
  
      const passwordHash = await argon2.hash(dto.password);
  
      const user = this.usersRepository.create({
        username,
        email,
        passwordHash,
      });
  
      try {
        const savedUser = await this.usersRepository.save(user);
  
        return {
          id: savedUser.id,
          username: savedUser.username,
          email: savedUser.email,
          createdAt: savedUser.createdAt,
        };
      } catch (error) {
        if (
          error instanceof QueryFailedError &&
          error.driverError.code === '23505'
        ) {
          throw new ConflictException(
            'Email or username already exists',
          );
        }
  
        throw error;
      }
    }
  async findByEmailWithPassword(email: string) {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', {
        email: email.toLowerCase(),
      })
      .getOne();
  }
  
  async findById(id: string) {
    return this.usersRepository.findOne({
      where: { id },
    });
  }
}