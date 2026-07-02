import { Module }               from '@nestjs/common';
import { MulterModule }         from '@nestjs/platform-express';
import storage                  from 'configs/storage.config';
import MainProfileCreate        from '@useCases/main/profiles/Create.useCase';
import MainProfileShow          from '@useCases/main/profiles/Show.useCase';
import MainProfileUpdate        from '@useCases/main/profiles/Update.useCase';
import MainProfileDelete        from '@useCases/main/profiles/Delete.useCase';
import MainProfileResetPassword from '@useCases/main/profiles/ResetPassword.useCase';
import MainSessionModule        from '../sessions/sessions.module';
import MainProfileController    from './profiles.controller';

@Module({
    imports : [
        MulterModule.register({ storage }),
        MainSessionModule
    ],
    controllers : [ MainProfileController ],
    providers   : [
        MainProfileCreate,
        MainProfileShow,
        MainProfileUpdate,
        MainProfileDelete,
        MainProfileResetPassword
    ]
})
export default class MainProfileModule {}
