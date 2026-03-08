import {
  Injectable, NestInterceptor, ExecutionContext,
  CallHandler,
} from '@nestjs/common'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

/**
 * Global response interceptor.
 * Wraps all responses in: { data, message, statusCode }
 * Already applied in main.ts via app.useGlobalInterceptors()
 */
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T> {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const ctx = _context.switchToHttp()
    const response = ctx.getResponse()

    return next.handle().pipe(
      map((data) => {
        // If controller already returns shaped response, pass through
        if (data && typeof data === 'object' && 'statusCode' in data) {
          return data
        }
        return {
          data,
          message: 'Success',
          statusCode: response.statusCode,
        }
      }),
    )
  }
}
