
import { HttpStatus } from '@nestjs/common';

import { BaseException } from './base.exception.js';

export class AppUnauthorizedException extends BaseException {
  constructor(
    message = 'Unauthorized',
    errorCode = 'UNAUTHORIZED',
    details?: unknown,
  ) {
    super(
      message,
      HttpStatus.UNAUTHORIZED,
      errorCode,
      details,
    );
  }
}
