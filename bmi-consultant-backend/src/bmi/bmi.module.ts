import { Module } from '@nestjs/common';
import { BmiService } from './bmi.service';
import { BmiController } from './bmi.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [BmiController],
  providers: [BmiService],
})
export class BmiModule {}
