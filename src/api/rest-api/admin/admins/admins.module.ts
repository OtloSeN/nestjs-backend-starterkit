import { Module }           from '@nestjs/common';
import AdminAdminCreate     from '@useCases/admin/admins/Create.useCase';
import AdminAdminList       from '@useCases/admin/admins/List.useCase';
import AdminAdminShowMe     from '@useCases/admin/admins/ShowMe.useCase';
import AdminAdminShow       from '@useCases/admin/admins/Show.useCase';
import AdminAdminUpdateMe   from '@useCases/admin/admins/UpdateMe.useCase';
import AdminAdminUpdate     from '@useCases/admin/admins/Update.useCase';
import AdminAdminDelete     from '@useCases/admin/admins/Delete.useCase';
import AdminSessionModule   from '../sessions/sessions.module';
import AdminAdminController from './admins.controller';

@Module({
    imports : [
        AdminSessionModule
    ],
    controllers : [ AdminAdminController ],
    providers   : [
        AdminAdminCreate,
        AdminAdminList,
        AdminAdminShowMe,
        AdminAdminShow,
        AdminAdminUpdateMe,
        AdminAdminUpdate,
        AdminAdminDelete
    ]
})

export default class AdminAdminModule {}
