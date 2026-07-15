import { ArgumentsHost, BadRequestException, Catch, ExceptionFilter } from "@nestjs/common";
import { Request, Response } from 'express';

@Catch(BadRequestException)
export class MyExceptionFilter<T extends BadRequestException> implements ExceptionFilter {
  catch(exception: T, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const statusCode = exception.getStatus ? exception.getStatus() : 400;
    const exceptionResponse = exception.getResponse ? exception.getResponse() : { message: 'Error', statusCode };
    const responseBody = typeof exceptionResponse === 'object' && exceptionResponse !== null
      ? exceptionResponse
      : { message: exceptionResponse };

    response.status(statusCode).json({
      ...responseBody,
      statusCode,
      timestamp: new Date().toISOString(),
    });
  }
}