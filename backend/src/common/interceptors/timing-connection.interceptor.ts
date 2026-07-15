import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";    
import { Observable, tap } from 'rxjs';

Injectable()
export class TimingConnectionInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
        const startnow = Date.now();

        return next.handle().pipe(
            tap(() => {
                const endnow = Date.now();
                const duration = endnow - startnow;
                console.log(`Tempo de execução: ${duration}ms`);
            }),
        );
    }
}
