
import { HttpStatus } from '@nestjs/common';

import { BaseException } from './base.exception.js';

export class AppBadRequestException extends BaseException {
  constructor(
    message = 'Bad request',
    errorCode = 'BAD_REQUEST',
    details?: unknown,
  ) {
    super(
      message,
      HttpStatus.BAD_REQUEST,
      errorCode,
      details,
    );
  }
}
