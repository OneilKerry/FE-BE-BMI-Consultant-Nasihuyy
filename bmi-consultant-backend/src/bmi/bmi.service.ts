import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BmiService {
  constructor(private prisma: PrismaService) {}

  private calculateBmi(weightKg: number, heightCm: number): number {
    const heightM = heightCm / 100;
    return +(weightKg / (heightM * heightM)).toFixed(2);
  }

  // ===============================
  // CREATE BMI RECORD
  // ===============================
  async createRecord(input: {
    userId: number;
    weightKg: number;
    heightCm: number;
  }) {
    const { userId, weightKg, heightCm } = input;

    const bmiValue = this.calculateBmi(weightKg, heightCm);

    // 🔹 cari kategori
    const category = await this.prisma.bmiCategory.findFirst({
      where: {
        minBmi: { lte: bmiValue },
        maxBmi: { gte: bmiValue },
      },
    });

    if (!category) {
      throw new BadRequestException('BMI category not found');
    }

    // 🔹 ambil rekomendasi berdasarkan kategori
    const recommendation =
      await this.prisma.recommendation.findFirst({
        where: {
          categoryId: category.id,
          language: 'id',
        },
        orderBy: { createdAt: 'desc' },
      });

    return this.prisma.bmiRecord.create({
      data: {
        userId,
        weightKg,
        heightCm,
        bmiValue,
        categoryId: category.id,
        recommendationId: recommendation?.id,
      },
      include: {
        category: true,
        recommendation: true,
      },
    });
  }

  // ===============================
  // GET LATEST BMI
  // ===============================
  async getLatest(userId: number) {
    return this.prisma.bmiRecord.findFirst({
      where: { userId },
      orderBy: { recordedAt: 'desc' },
      include: {
        category: true,
        recommendation: true,
      },
    });
  }

  // ===============================
  // GET HISTORY
  // ===============================
  async getHistory(userId: number) {
    return this.prisma.bmiRecord.findMany({
      where: { userId },
      orderBy: { recordedAt: 'desc' },
      include: {
        category: true,
        recommendation: true,
      },
    });
  }
}
