import { Body, Controller, Get, Post, Put, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@UseGuards(JwtAuthGuard)
@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get('me')
  getMyProfile(@CurrentUser() user: any) {
    return this.profileService.getMyProfile(user.userId);
  }

  @Post()
  createProfile(@CurrentUser() user: any, @Body() dto: CreateProfileDto) {
    return this.profileService.createProfile(user.userId, dto);
  }

  @Post()
  create(@CurrentUser() user: any, @Body() dto: CreateProfileDto) {
    return this.profileService.create(user.userId, dto);
  }

  @Put()
  updateProfile(@CurrentUser() user: any, @Body() dto: UpdateProfileDto) {
    return this.profileService.updateProfile(user.userId, dto);
  }
}
