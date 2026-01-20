import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { ProfileModule } from './profile/profile.module';
import { BmiModule } from './bmi/bmi.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { RecommendationModule } from './recommendation/recommendation.module';


@Module({
  imports: [PrismaModule, UsersModule, AuthModule, 
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    AuthModule,
    ProfileModule,
    BmiModule,
    DashboardModule,
    RecommendationModule],
})
export class AppModule {}
