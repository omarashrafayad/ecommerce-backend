
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

import type { ErrorResponse } from '../../common/interfaces/error-response.interface.js';

interface HttpRequest {
  method: string;
  url: string;
}

@Catch()
export class CustomExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(CustomExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const httpContext = host.switchToHttp();

    const request = httpContext.getRequest<HttpRequest>();
    const response = httpContext.getResponse();

    const { method, url } = request;

    let statusCode: number;
    let message: string | string[];
    let errorCode: string | undefined;
    let details: unknown;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();

      const exceptionResponse = exception.getResponse();

      if (
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null
      ) {
        const errorBody = exceptionResponse as Record<string, unknown>;
        const responseMessage = errorBody.message;

        message =
          typeof responseMessage === 'string' ||
          Array.isArray(responseMessage)
            ? (responseMessage as string | string[])
            : exception.message;

        errorCode =
          typeof errorBody.errorCode === 'string'
            ? errorBody.errorCode
            : undefined;

        details = errorBody.details;
      } else {
        message =
          typeof exceptionResponse === 'string'
            ? exceptionResponse
            : exception.message;
      }
    } else {
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
    }

    const logMessage = `${method} ${url} ${statusCode}`;

    if (statusCode >= 500) {
      this.logger.error(
        `${logMessage} - ${exception instanceof Error ? exception.message : 'Unknown error'}`,
        exception instanceof Error ? exception.stack : undefined,
      );
    } else {
      this.logger.warn(logMessage);
    }

    const errorResponse: ErrorResponse = {
      statusCode,
      message,
      ...(errorCode && { errorCode }),
      ...(details !== undefined && { details }),
      timestamp: new Date().toISOString(),
      path: url,
    };

    response.status(statusCode).json(errorResponse);
  }
}
