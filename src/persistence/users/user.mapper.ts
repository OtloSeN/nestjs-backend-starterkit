import User       from 'src/domain/users/user';
import UserEntity from './user.entity';

export function toDomain(entity: UserEntity): User {
    return User.fromPersistence({
        id           : entity.id,
        status       : entity.status,
        email        : entity.email,
        firstName    : entity.firstName,
        lastName     : entity.lastName,
        avatarPath   : entity.avatarPath,
        passwordHash : entity.passwordHash,
        salt         : entity.salt,
        createdAt    : entity.createdAt,
        updatedAt    : entity.updatedAt
    });
}

export function toPersistence(user: User): UserEntity {
    const entity = new UserEntity();

    entity.status = user.status;
    entity.email = user.email;
    entity.firstName = user.firstName;
    entity.lastName = user.lastName;
    entity.avatarPath = user.avatarPath;
    entity.passwordHash = user.passwordHash;
    entity.salt = user.salt;

    return entity;
}
