import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Gender } from '@prisma/client';


@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  async getMyProfile(userId: number) {
    return this.prisma.profile.findUnique({
      where: { userId },
    });
  }
  
  async create(userId: number, dto: CreateProfileDto) {
  return this.prisma.profile.create({
    data: {
      userId,
      fullName: dto.fullName,
      gender: dto.gender,
      birthDate: new Date(dto.birthDate),
    },
  });
}


  async createProfile(userId: number, dto: CreateProfileDto) {
    const existing = await this.prisma.profile.findUnique({
      where: { userId },
    });

    if (existing) {
      throw new BadRequestException('Profile already exists');
    }

    return this.prisma.profile.create({
      data: {
        ...dto,
        birthDate: new Date(dto.birthDate),
        userId,
      },
    });
  }

  async updateProfile(userId: number, dto: UpdateProfileDto) {
    return this.prisma.profile.update({
      where: { userId },
      data: {
        ...dto,
        birthDate: dto.birthDate
          ? new Date(dto.birthDate)
          : undefined,
      },
    });
  }
}
