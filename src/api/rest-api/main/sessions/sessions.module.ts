import { Module }            from '@nestjs/common';
import MainSessionCreate     from '@useCases/main/sessions/Create.useCase';
import MainSessionCheck      from '@useCases/main/sessions/Check.useCase';
import MainSessionController from './sessions.controller';
import MainSessionGuard      from './sessions.guard';

@Module({
    controllers : [ MainSessionController ],
    providers   : [
        MainSessionGuard,
        MainSessionCreate,
        MainSessionCheck
    ],
    exports : [
        MainSessionCheck
    ]
})
export default class MainSessionModule {}
