import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecommendationDto } from './dto/create-recommendation.dto';

@Injectable()
export class RecommendationService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateRecommendationDto) {
    return this.prisma.recommendation.create({
      data: dto,
    });
  }

  findByCategory(categoryId: number) {
    return this.prisma.recommendation.findFirst({
      where: { categoryId },
      orderBy: { createdAt: 'desc' },
    });
  }

  findAll() {
    return this.prisma.recommendation.findMany({
      include: {
        category: true,
      },
    });
  }
}
