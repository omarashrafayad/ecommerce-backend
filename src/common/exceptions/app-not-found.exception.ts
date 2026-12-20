
import { HttpStatus } from '@nestjs/common';

import { BaseException } from './base.exception.js';

export class AppNotFoundException extends BaseException {
  constructor(
    message = 'Resource not found',
    errorCode = 'RESOURCE_NOT_FOUND',
    details?: unknown,
  ) {
    super(
      message,
      HttpStatus.NOT_FOUND,
      errorCode,
      details,
    );
  }
}
