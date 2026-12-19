import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './core/database/prisma.service.js';

@Controller('api')
export class AppController {
  constructor(
    private readonly prismaService: PrismaService,
  ) {}

  @Get('database-test')
  async testDatabase() {
    const result = await this.prismaService.$queryRaw<
      { current_time: Date }[]
    >`SELECT NOW() AS current_time`;

    return {
      message: 'Database connection successful',
      databaseTime: result[0].current_time,
    };
  }
}