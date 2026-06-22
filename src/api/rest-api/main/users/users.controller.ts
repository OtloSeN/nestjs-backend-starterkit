import { Body, Controller, Get, Param, Post, UploadedFiles, UseFilters, UseInterceptors } from '@nestjs/common';
import { ApiConsumes, ApiCreatedResponse, ApiOkResponse, ApiTags }                        from '@nestjs/swagger';
import { AnyFilesInterceptor }                                                            from '@nestjs/platform-express';
import mergeBodyWithFiles                                                                 from '@common/utils/mergeBodyWithFiles';
import RegisterUser, { RegisterUserParams }                                               from 'src/app/users/register-user.useCase';
import GetUser                                                                            from 'src/app/users/get-user.useCase';
import UserResponse                                                                       from 'src/app/users/user.response';
import DomainExceptionFilter                                                              from './domain-exception.filter';

@ApiTags('Example Users (Onion)')
@Controller('/users')
@UseFilters(DomainExceptionFilter)
export default class MainUsersController {
    constructor(
        private readonly registerUser: RegisterUser,
        private readonly getUser: GetUser
    ) {}

    @Post('/')
    @ApiConsumes('multipart/form-data')
    @ApiCreatedResponse({ type: UserResponse })
    @UseInterceptors(AnyFilesInterceptor())
    register(
    @Body() body: RegisterUserParams,
        @UploadedFiles() files: Express.Multer.File[]
    ) {
        return this.registerUser.run({
            data : mergeBodyWithFiles(body, files)
        });
    }

    @Get('/:id')
    @ApiOkResponse({ type: UserResponse })
    getById(@Param('id') id: string) {
        return this.getUser.run({
            data : { id: Number(id) }
        });
    }
}
