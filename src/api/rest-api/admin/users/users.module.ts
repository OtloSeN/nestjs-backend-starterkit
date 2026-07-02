import { Module }          from '@nestjs/common';
import AdminUserList       from '@useCases/admin/users/List.useCase';
import AdminUserShow       from '@useCases/admin/users/Show.useCase';
import AdminUserUpdate     from '@useCases/admin/users/Update.useCase';
import AdminSessionModule  from '../sessions/sessions.module';
import AdminUserController from './users.controller';

@Module({
    imports : [
        AdminSessionModule
    ],
    controllers : [ AdminUserController ],
    providers   : [
        AdminUserList,
        AdminUserShow,
        AdminUserUpdate
    ]
})

export default class AdminUserModule {}
