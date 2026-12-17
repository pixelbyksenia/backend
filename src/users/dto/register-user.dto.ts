import {
    IsEmail,
    IsString,
    Length,
    MaxLength,
    Matches,
  } from 'class-validator';
  
  export class RegisterUserDto {
    @IsString()
    @Length(3, 30)
    @Matches(/^[a-zA-Z0-9_]+$/)
    username!: string;
  
    @IsEmail()
    @MaxLength(255)
    email!: string;
  
    @IsString()
    @Length(8, 128)
    password!: string;
  }