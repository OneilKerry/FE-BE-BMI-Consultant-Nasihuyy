import { IsEnum, IsInt, IsNotEmpty, IsDateString } from 'class-validator';
import { Gender } from '@prisma/client';

export class CreateProfileDto {
  @IsNotEmpty()
  fullName: string;

  gender: 'MALE' | 'FEMALE';

  @IsDateString()
  birthDate: string;
}
