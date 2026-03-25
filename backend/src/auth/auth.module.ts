import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { RedisService } from './auth.service';

@Module({
  controllers: [AuthController],
  providers: [RedisService],
})
export class AuthModule {}