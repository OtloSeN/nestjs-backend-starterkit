import { Reflector } from '@nestjs/core';
import { RolePermissions } from '@domainModels/Role';

const RequiredAdminPermissions = Reflector.createDecorator<RolePermissions[]>();

export default RequiredAdminPermissions;
