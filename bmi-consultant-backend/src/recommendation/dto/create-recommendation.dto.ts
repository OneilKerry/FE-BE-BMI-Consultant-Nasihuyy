import { IsInt, IsString } from 'class-validator';

export class CreateRecommendationDto {
  @IsInt()
  categoryId: number;

  @IsString()
  title: string;

  @IsString()
  content: string;

  @IsString()
  language: string;
}
