import crypto                   from 'crypto';
import { extname }              from 'path';
import { InvalidUserDataError } from './errors';

export enum UserStatuses {
    ACTIVE = 'ACTIVE',
    BLOCKED = 'BLOCKED'
}

const MIN_PASSWORD_LENGTH = 8; // eslint-disable-line more/no-hardcoded-password
const AVATAR_DIR = 'users/avatars';

interface IUserProps {
    id?          : number;
    status       : UserStatuses;
    email        : string;
    firstName    : string;
    lastName     : string;
    avatarPath   : string;
    passwordHash : string;
    salt         : string;
    createdAt?   : Date;
    updatedAt?   : Date;
}

interface IUserCreateProps {
    email        : string;
    firstName    : string;
    lastName     : string;
    avatarPath   : string;
    passwordHash : string;
    salt         : string;
}

/**
 * Pure domain entity. Holds data and invariants only — no TypeORM, no I/O.
 * Side effects (persistence, file upload) are orchestrated by the use case.
 */
export default class User {
    readonly id? : number;

    status : UserStatuses;

    email : string;

    firstName : string;

    lastName : string;

    avatarPath : string;

    passwordHash : string;

    salt : string;

    readonly createdAt? : Date;

    readonly updatedAt? : Date;

    static readonly MIN_PASSWORD_LENGTH = MIN_PASSWORD_LENGTH;

    private constructor(props: IUserProps) {
        this.id = props.id;
        this.status = props.status;
        this.email = props.email;
        this.firstName = props.firstName;
        this.lastName = props.lastName;
        this.avatarPath = props.avatarPath;
        this.passwordHash = props.passwordHash;
        this.salt = props.salt;
        this.createdAt = props.createdAt;
        this.updatedAt = props.updatedAt;
    }

    static create(props: IUserCreateProps): User {
        if (!props.email) {
            throw new InvalidUserDataError();
        }

        if (!props.firstName || !props.lastName) {
            throw new InvalidUserDataError();
        }

        return new User({
            ...props,
            status : UserStatuses.ACTIVE
        });
    }

    static fromPersistence(props: IUserProps): User {
        return new User(props);
    }

    static buildAvatarPath(originalname: string): string {
        return `${AVATAR_DIR}/${crypto.randomUUID()}${extname(originalname)}`;
    }

    get isActive(): boolean {
        return this.status === UserStatuses.ACTIVE;
    }

    get isBlocked(): boolean {
        return this.status === UserStatuses.BLOCKED;
    }
}
