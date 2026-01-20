import { IsEnum, IsNumber, IsOptional, Min } from 'class-validator';
export class CreateBmiDto {
  @IsNumber()
  @Min(1)
  weightKg: number;

  @IsNumber()
  @Min(1)
  heightCm: number;
}
