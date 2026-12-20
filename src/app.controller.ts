
import { Controller, Get } from '@nestjs/common';

import { AppNotFoundException } from './common/exceptions/app-not-found.exception.js';

@Controller('api')
export class AppController {
  @Get('exception-test')
  testException() {
    throw new AppNotFoundException(
      'Product not found',
      'PRODUCT_NOT_FOUND',
    );
  }
  @Get('internal-error-test')
testInternalError() {
  throw new Error('Sensitive database connection information');
}
}
