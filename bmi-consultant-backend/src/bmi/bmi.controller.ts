import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { BmiService } from './bmi.service';
import { CreateBmiDto } from './dto/create-bmi.dto';

@UseGuards(JwtAuthGuard)
@Controller('bmi')
export class BmiController {
  constructor(private bmiService: BmiService) {}

  @Post()
  create(
    @CurrentUser() user: any,
    @Body() dto: CreateBmiDto,
  ) {
    return this.bmiService.createRecord({
      userId: user.userId,
      weightKg: dto.weightKg,
      heightCm: dto.heightCm,
    });
  }

  @Get('latest')
  getLatest(@CurrentUser() user: any) {
    return this.bmiService.getLatest(user.userId);
  }

  @Get('history')
  getHistory(@CurrentUser() user: any) {
    return this.bmiService.getHistory(user.userId);
  }
}
