import { Module }          from '@nestjs/common';
import { MulterModule }    from '@nestjs/platform-express';
import storage             from 'configs/storage.config';
import { USER_REPOSITORY } from 'src/domain/users/user.repository';
import { FILE_STORAGE }    from 'src/domain/users/file-storage';
import UserRepositoryImpl  from 'src/persistence/users/user.repository';
import S3FileStorage       from 'src/infrastructure/file-storage/s3-file-storage';
import RegisterUser        from 'src/app/users/register-user.useCase';
import GetUser             from 'src/app/users/get-user.useCase';
import MainUsersController from './users.controller';

@Module({
    imports : [
        MulterModule.register({ storage })
    ],
    controllers : [ MainUsersController ],
    providers   : [
        RegisterUser,
        GetUser,
        {
            provide  : USER_REPOSITORY,
            useClass : UserRepositoryImpl
        },
        {
            provide  : FILE_STORAGE,
            useClass : S3FileStorage
        }
    ]
})
export default class MainUsersModule {}
