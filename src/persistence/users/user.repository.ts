import { Injectable }              from '@nestjs/common';
import dataSource                  from 'src/domain/dataSource';
import User                        from 'src/domain/users/user';
import { UserRepository }          from 'src/domain/users/user.repository';
import { EmailAlreadyTakenError }  from 'src/domain/users/errors';
import UserEntity                  from './user.entity';
import { toDomain, toPersistence } from './user.mapper';

const ER_DUP_ENTRY = 'ER_DUP_ENTRY';

@Injectable()
export default class UserRepositoryImpl implements UserRepository {
    private get repository() {
        return dataSource.getRepository(UserEntity);
    }

    async save(user: User): Promise<User> {
        try {
            const savedEntity = await this.repository.save(toPersistence(user));

            return toDomain(savedEntity);
        } catch (error) {
            if ((error as { code?: string }).code === ER_DUP_ENTRY) {
                throw new EmailAlreadyTakenError();
            }

            throw error;
        }
    }

    async findById(id: number): Promise<User | null> {
        const entity = await this.repository.findOne({ where: { id } });

        return entity ? toDomain(entity) : null;
    }
}
