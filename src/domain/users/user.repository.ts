import User from './user';


export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

export interface UserRepository {
    save(user: User): Promise<User>;
    findById(id: number): Promise<User | null>;
}
