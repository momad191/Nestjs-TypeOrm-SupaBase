import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  fullName: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  passwordHash: string; // (you can rename to password if hashing later)

  @IsString()
  role: string;
}

