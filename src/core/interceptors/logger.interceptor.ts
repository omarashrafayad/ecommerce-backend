
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';

import { Observable, tap } from 'rxjs';

interface HttpRequest {
  method: string;
  url: string;
}

interface HttpResponse {
  statusCode: number;
}

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggerInterceptor.name);

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    const httpContext = context.switchToHttp();

    const request = httpContext.getRequest<HttpRequest>();
    const response = httpContext.getResponse<HttpResponse>();

    const { method, url } = request;

    const startTime = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - startTime;

          this.logger.log(
            `${method} ${url} ${response.statusCode} - ${duration}ms`,
          );
        },

        error: () => {
          const duration = Date.now() - startTime;

          this.logger.error(
            `${method} ${url} ${response.statusCode} - ${duration}ms`,
          );
        },
      }),
    );
  }
}
