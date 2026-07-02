import { Module }              from '@nestjs/common';
import AdminRoleCreate         from '@useCases/admin/roles/Create.useCase';
import AdminRoleList           from '@useCases/admin/roles/List.useCase';
import AdminRoleShow           from '@useCases/admin/roles/Show.useCase';
import AdminRoleUpdate         from '@useCases/admin/roles/Update.useCase';
import AdminRoleDelete         from '@useCases/admin/roles/Delete.useCase';
import AdminRolePermissionList from '@useCases/admin/roles/ListPermissions';
import AdminSessionModule      from '../sessions/sessions.module';
import AdminRoleController     from './roles.controller';

@Module({
    imports : [
        AdminSessionModule
    ],
    controllers : [ AdminRoleController ],
    providers   : [
        AdminRoleCreate,
        AdminRoleList,
        AdminRoleShow,
        AdminRoleUpdate,
        AdminRoleDelete,
        AdminRolePermissionList
    ]
})

export default class AdminRoleModule {}
