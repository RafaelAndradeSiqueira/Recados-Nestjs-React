import { CallHandler, ExecutionContext } from "@nestjs/common";
import { Observable } from "rxjs";


export class AuthTesteInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const authorizationHeader = request.headers?.authorization?.split?.(' ')?.[1];
    if(!authorizationHeader || authorizationHeader !== '123456') {
        throw new Error('Unauthorized');
    }

    return next.handle();
  }

}