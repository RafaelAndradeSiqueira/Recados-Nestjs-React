import { BadRequestException, CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { catchError, Observable, throwError } from "rxjs";

@Injectable()
export class ErrorHandlingInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
        return next.handle().pipe(
            catchError((error) => {
                return throwError(() => {
                    if(error.name === 'NotFoundException') {
                        return new BadRequestException('Recurso não encontrado');
                    }
                    return new BadRequestException('Ocorreu um erro inesperado');
                });
            })
        );
    }
}