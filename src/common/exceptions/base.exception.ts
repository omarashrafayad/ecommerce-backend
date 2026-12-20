
import { HttpException, HttpStatus } from '@nestjs/common';

export abstract class BaseException extends HttpException {
  constructor(
    message: string,
    statusCode: HttpStatus,
    errorCode?: string,
    details?: unknown,
  ) {
    super(
      {
        message,
        ...(errorCode && { errorCode }),
        ...(details !== undefined && { details }),
      },
      statusCode,
    );
  }
}
