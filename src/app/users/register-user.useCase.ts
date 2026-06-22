import { Inject, Injectable }                  from '@nestjs/common';
import { ApiProperty }                         from '@nestjs/swagger';
import Joi                                     from 'joi';
import BaseUseCase                             from '@common/BaseUseCase';
import { ALLOWED_IMG_MIMETYPES, MAX_IMG_SIZE } from '@common/constants';
import User                                    from 'src/domain/users/user';
import PasswordHasher                          from 'src/domain/users/password-hasher';
import { USER_REPOSITORY, UserRepository }     from 'src/domain/users/user.repository';
import { FILE_STORAGE, FileStorage }           from 'src/domain/users/file-storage';
import UserResponse                            from './user.response';

export class RegisterUserParams {
    @ApiProperty()
    email : string;

    @ApiProperty()
    firstName : string;

    @ApiProperty()
    lastName : string;

    @ApiProperty({ type: 'string', format: 'binary' })
    avatar : Express.Multer.File;

    @ApiProperty()
    password : string;
}

@Injectable()
export default class RegisterUser extends BaseUseCase<
    RegisterUserParams,
    undefined,
    UserResponse
> {
    constructor(
        @Inject(USER_REPOSITORY) private readonly userRepository: UserRepository,
        @Inject(FILE_STORAGE) private readonly fileStorage: FileStorage
    ) {
        super();
    }

    protected validationSchema = Joi.object<RegisterUserParams>({
        email     : Joi.string().email().required(),
        firstName : Joi.string().trim().max(255).required(),
        lastName  : Joi.string().trim().max(255).required(),
        avatar    : Joi.object({
            originalname : Joi.string().required(),
            mimetype     : Joi.string().valid(...ALLOWED_IMG_MIMETYPES).required(),
            path         : Joi.string().required(),
            size         : Joi.number().integer().positive().max(MAX_IMG_SIZE).required()
        }).required(),
        password : Joi.string().trim().min(User.MIN_PASSWORD_LENGTH).required()
    });

    protected async execute(data: RegisterUserParams): Promise<UserResponse> {
        const salt = PasswordHasher.generateSalt();
        const passwordHash = await PasswordHasher.hash(data.password, salt);
        const avatarPath = User.buildAvatarPath(data.avatar.originalname);

        const user = User.create({
            email     : data.email,
            firstName : data.firstName,
            lastName  : data.lastName,
            avatarPath,
            passwordHash,
            salt
        });

        const savedUser = await this.userRepository.save(user);

        await this.fileStorage.upload({
            path     : avatarPath,
            filepath : data.avatar.path,
            mimetype : data.avatar.mimetype
        });

        const avatarLink = await this.fileStorage.getSignedUrl(savedUser.avatarPath);

        return new UserResponse(savedUser, avatarLink);
    }
}
