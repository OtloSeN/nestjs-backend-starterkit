import { ApiProperty }        from '@nestjs/swagger';
import User, { UserStatuses } from 'src/domain/users/user';

export default class UserResponse {
    @ApiProperty()
    id : number;

    @ApiProperty()
    email : string;

    @ApiProperty({ enum: UserStatuses })
    status : UserStatuses;

    @ApiProperty()
    firstName : string;

    @ApiProperty()
    lastName : string;

    @ApiProperty()
    avatarLink : string;

    @ApiProperty()
    createdAt : Date;

    @ApiProperty()
    updatedAt : Date;

    constructor(user: User, avatarLink: string) {
        this.id = user.id;
        this.email = user.email;
        this.status = user.status;
        this.firstName = user.firstName;
        this.lastName = user.lastName;
        this.avatarLink = avatarLink;
        this.createdAt = user.createdAt;
        this.updatedAt = user.updatedAt;
    }
}
