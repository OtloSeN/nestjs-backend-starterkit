import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { AdminSessionDto } from '@common/dto';

const AdminSessionContext = createParamDecorator((data: unknown, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();

  return request.sessionContext as AdminSessionDto;
});

export default AdminSessionContext;
