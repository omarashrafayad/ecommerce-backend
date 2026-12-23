import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { API_TAGS } from './common/constants/api-tags.constant.js';
import { AppService } from './app.service.js';
import { ApiSuccessResponse } from './common/decorators/api-success-response.decorator.js';
import { ApiErrorResponse } from './common/decorators/api-error-response.decorator.js';
import { Public } from './common/decorators/public.decorator.js';

@ApiTags(API_TAGS.GENERAL)
@Controller('api')
export class AppController {
  constructor(
    private readonly appService: AppService,
  ) {}
// @Public()
@Get('welcome')
@ApiOperation({
  summary: 'Welcome endpoint',
  description: 'Returns a welcome message from the API.',
})
@ApiSuccessResponse(String)
@ApiErrorResponse(400, 'Bad Request')
@ApiErrorResponse(500, 'Internal Server Error')
getWelcome(): string {
  return this.appService.getHello();
}
}