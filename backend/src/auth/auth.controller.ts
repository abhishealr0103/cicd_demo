import { Controller, Post, Body } from '@nestjs/common';
import { RedisService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly redisService: RedisService) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {
    const key = `user:${body.email}`;

    await this.redisService.set(key, body);

    return {
      message: 'User stored in Redis',
      key: key
    };
  }
}