import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { UserStatuses }                                                               from 'src/domain/users/user';

@Entity({ name: 'ExampleUsers' })
export default class UserEntity {
    @PrimaryGeneratedColumn({ type: 'int' })
    id : number;

    @Column({ type: 'enum', enum: UserStatuses, nullable: false, default: UserStatuses.ACTIVE })
    status : UserStatuses;

    @Column({ type: 'varchar', nullable: false, unique: true })
    email : string;

    @Column({ type: 'varchar', nullable: false })
    firstName : string;

    @Column({ type: 'varchar', nullable: false })
    lastName : string;

    @Column({ type: 'varchar', nullable: false })
    avatarPath : string;

    @Column({ type: 'varchar', nullable: false })
    passwordHash : string;

    @Column({ type: 'varchar', nullable: false })
    salt : string;

    @CreateDateColumn({ type: 'datetime', nullable: false })
    createdAt : Date;

    @UpdateDateColumn({ type: 'datetime', nullable: false })
    updatedAt : Date;
}
