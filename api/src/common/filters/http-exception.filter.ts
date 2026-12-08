import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse();
    const status = exception.getStatus();
    const payload = exception.getResponse();
    response.status(status).json({
      success: false,
      statusCode: status,
      message: typeof payload === 'string' ? payload : (payload as { message?: string }).message,
    });
  }
}