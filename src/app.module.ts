import { Module } from '@nestjs/common';

import { CoreModule } from './core/core.module.js';
import { UserModule } from './modules/user/user.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
  imports: [CoreModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}