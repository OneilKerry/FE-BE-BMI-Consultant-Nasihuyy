import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getSummary(userId: number) {
    const records = await this.prisma.bmiRecord.findMany({
      where: { userId },
      orderBy: { recordedAt: 'desc' },
      include: {
        category: true,
        recommendation: true,
      },
    });

    if (records.length === 0) {
      return {
        latestBmi: null,
        category: null,
        recommendation: null,
        averageBmi: null,
        totalRecords: 0,
        trend: null,
      };
    }

    const latest = records[0];

    const avg =
      records.reduce(
        (sum, r) => sum + Number(r.bmiValue),
        0,
      ) / records.length;

    let trend: 'UP' | 'DOWN' | 'STABLE' = 'STABLE';

    if (records.length >= 2) {
      const diff =
        Number(records[0].bmiValue) -
        Number(records[1].bmiValue);

      if (diff > 0.2) trend = 'UP';
      else if (diff < -0.2) trend = 'DOWN';
    }

    return {
      latestBmi: latest.bmiValue,
      category: latest.category,
      recommendation: latest.recommendation,
      averageBmi: +avg.toFixed(2),
      totalRecords: records.length,
      trend,
    };
  }
}

