import { Reflector } from '@nestjs/core';
import { UserStatuses } from '@domainModels/User';

const AllowedUserStatuses = Reflector.createDecorator<UserStatuses[]>();

export default AllowedUserStatuses;
