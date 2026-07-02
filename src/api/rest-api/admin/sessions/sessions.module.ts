import { Module }             from '@nestjs/common';
import AdminSessionCreate     from '@useCases/admin/sessions/Create.useCase';
import AdminSessionCheck      from '@useCases/admin/sessions/Check.useCase';
import AdminSessionController from './sessions.controller';

@Module({
    controllers : [ AdminSessionController ],
    providers   : [
        AdminSessionCreate,
        AdminSessionCheck
    ],
    exports : [
        AdminSessionCheck
    ]
})

export default class AdminSessionModule {}
