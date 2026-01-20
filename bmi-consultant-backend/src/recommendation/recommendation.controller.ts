import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';
import { CreateRecommendationDto } from './dto/create-recommendation.dto';

@Controller('recommendations')
export class RecommendationController {
  constructor(private readonly service: RecommendationService) {}

  @Post()
  create(@Body() dto: CreateRecommendationDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('by-category')
  findByCategory(@Query('categoryId') categoryId: string) {
    return this.service.findByCategory(+categoryId);
  }
}
