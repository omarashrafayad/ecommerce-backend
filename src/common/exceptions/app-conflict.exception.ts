
import { HttpStatus } from '@nestjs/common';

import { BaseException } from './base.exception.js';

export class AppConflictException extends BaseException {
  constructor(
    message = 'Resource conflict',
    errorCode = 'RESOURCE_CONFLICT',
    details?: unknown,
  ) {
    super(
      message,
      HttpStatus.CONFLICT,
      errorCode,
      details,
    );
  }
}
