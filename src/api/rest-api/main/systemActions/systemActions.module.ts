import { Module }                    from '@nestjs/common';
import MainSystemActionShow          from '@useCases/main/systemActions/Show.useCase';
import MainSystemActionPasswordReset from '@useCases/main/systemActions/ResetPassword.useCase';
import MainSessionModule             from '../sessions/sessions.module';
import MainSystemActionsController   from './systemActions.controller';

@Module({
    imports     : [ MainSessionModule ],
    controllers : [ MainSystemActionsController ],
    providers   : [
        MainSystemActionShow,
        MainSystemActionPasswordReset
    ]
})
export default class MainSystemActionsModule {}
