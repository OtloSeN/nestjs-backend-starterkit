import { Inject, Injectable }              from '@nestjs/common';
import Joi                                 from 'joi';
import BaseUseCase                         from '@common/BaseUseCase';
import { USER_REPOSITORY, UserRepository } from 'src/domain/users/user.repository';
import { FILE_STORAGE, FileStorage }       from 'src/domain/users/file-storage';
import { UserNotFoundError }               from 'src/domain/users/errors';
import UserResponse                        from './user.response';

export class GetUserParams {
    id : number;
}

@Injectable()
export default class GetUser extends BaseUseCase<
    GetUserParams,
    undefined,
    UserResponse
> {
    constructor(
        @Inject(USER_REPOSITORY) private readonly userRepository: UserRepository,
        @Inject(FILE_STORAGE) private readonly fileStorage: FileStorage
    ) {
        super();
    }

    protected validationSchema = Joi.object<GetUserParams>({
        id : Joi.number().integer().positive().required()
    });

    protected async execute(data: GetUserParams): Promise<UserResponse> {
        const user = await this.userRepository.findById(data.id);

        if (!user) {
            throw new UserNotFoundError();
        }

        const avatarLink = await this.fileStorage.getSignedUrl(user.avatarPath);

        return new UserResponse(user, avatarLink);
    }
}
