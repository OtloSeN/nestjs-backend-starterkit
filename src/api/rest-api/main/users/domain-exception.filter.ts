import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { DomainError }                                       from 'src/domain/users/errors';

const STATUS_BY_CODE: Record<string, number> = {
    USER_NOT_FOUND        : HttpStatus.NOT_FOUND,
    USER_EMAIL_NOT_UNIQUE : HttpStatus.CONFLICT,
    USER_INVALID_DATA     : HttpStatus.BAD_REQUEST
};

@Catch(DomainError)
export default class DomainExceptionFilter implements ExceptionFilter {
    catch(exception: DomainError, host: ArgumentsHost) {
        const response = host.switchToHttp().getResponse();
        const status = STATUS_BY_CODE[exception.code] ?? HttpStatus.BAD_REQUEST;

        response.status(status).json({ code: exception.code });
    }
}
