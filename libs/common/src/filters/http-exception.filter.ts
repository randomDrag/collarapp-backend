import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { WinstonLogger } from '../logger/winston.logger';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException ? exception.getResponse() : null;

    const errorBody =
      typeof exceptionResponse === 'object' && exceptionResponse !== null
        ? exceptionResponse
        : { message: 'Internal server error' };

    WinstonLogger.error(
      `${request.method} ${request.url} — ${status}`,
      exception instanceof Error ? exception.stack : '',
      'HttpExceptionFilter',
    );

    response.status(status).json({
      success: false,
      error: {
        statusCode: status,
        ...(errorBody as object),
        timestamp: new Date().toISOString(),
        path: request.url,
      },
    });
  }
}
