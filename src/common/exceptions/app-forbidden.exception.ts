
import { HttpStatus } from '@nestjs/common';

import { BaseException } from './base.exception.js';

export class AppForbiddenException extends BaseException {
  constructor(
    message = 'Forbidden',
    errorCode = 'FORBIDDEN',
    details?: unknown,
  ) {
    super(
      message,
      HttpStatus.FORBIDDEN,
      errorCode,
      details,
    );
  }
}
