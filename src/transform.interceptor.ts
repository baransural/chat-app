import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => ({
        status: 'success',
        message: data.message || 'Operation successful', // Eğer mesaj yoksa varsayılan bunu yazar
        data: data.result || data, // Eğer veriyi 'result' içinde göndermediysen direkt datayı alır
      })),
    );
  }
}