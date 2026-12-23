
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';

import type { Request, Response } from 'express';
import { map, Observable } from 'rxjs';

import type { SuccessResponse } from '../../common/interfaces/success-response.interface.js';

@Injectable()
export class TransformResponseInterceptor<T>
  implements NestInterceptor<T, SuccessResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<SuccessResponse<T>> {
    const httpContext = context.switchToHttp();

    const request = httpContext.getRequest<Request>();
    const response = httpContext.getResponse<Response>();

    return next.handle().pipe(
      map((data: T): SuccessResponse<T> => ({
        success: true,
        statusCode: response.statusCode,
        message: 'Request completed successfully',
        data,
        timestamp: new Date().toISOString(),
        path: request.url,
      })),
    );
  }
}
