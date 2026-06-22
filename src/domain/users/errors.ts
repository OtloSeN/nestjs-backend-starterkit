export class DomainError extends Error {
    constructor(public readonly code: string) {
        super(code);
        this.name = new.target.name;
    }
}

export class InvalidUserDataError extends DomainError {
    constructor() {
        super('USER_INVALID_DATA');
    }
}

export class EmailAlreadyTakenError extends DomainError {
    constructor() {
        super('USER_EMAIL_NOT_UNIQUE');
    }
}

export class UserNotFoundError extends DomainError {
    constructor() {
        super('USER_NOT_FOUND');
    }
}
